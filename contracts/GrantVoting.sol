// SPDX-License-Identifier: MIT
pragma solidity ^0.8.25;

import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

interface IGrantTokenForVoting {
    function getPastVotes(address account, uint256 timepoint) external view returns (uint256);
}

interface IProjectRegistryForVoting {
    function isProjectActive(uint256 projectId) external view returns (bool);
    function isProjectApproved(uint256 projectId) external view returns (bool);
}

contract GrantVoting is Ownable {
    struct VotingRound {
        uint256 id;
        uint64 startTime;
        uint64 endTime;
        uint48 snapshotBlock;
        bool finalized;
        bool exists;
    }

    IGrantTokenForVoting public immutable token;
    IProjectRegistryForVoting public immutable registry;

    uint256 public nextRoundId = 1;
    mapping(uint256 => VotingRound) public votingRounds;
    mapping(uint256 => uint256[]) private eligibleProjects;
    mapping(uint256 => mapping(uint256 => bool)) public isProjectEligible;
    mapping(uint256 => mapping(uint256 => uint256)) public projectVotes;
    mapping(uint256 => mapping(address => uint256)) public usedVotingPower;

    event VotingRoundCreated(
        uint256 indexed roundId,
        uint256 startTime,
        uint256 endTime,
        uint256 snapshotBlock
    );
    event Voted(
        uint256 indexed roundId,
        uint256 indexed projectId,
        address indexed voter,
        uint256 amount
    );
    event VotingRoundFinalized(uint256 indexed roundId);

    constructor(address initialOwner, address tokenAddress, address registryAddress)
        Ownable(initialOwner)
    {
        require(tokenAddress != address(0), "GrantVoting: invalid token");
        require(registryAddress != address(0), "GrantVoting: invalid registry");
        token = IGrantTokenForVoting(tokenAddress);
        registry = IProjectRegistryForVoting(registryAddress);
    }

    function createVotingRound(
        uint64 startTime,
        uint64 endTime,
        uint256[] calldata projectIds
    ) external onlyOwner returns (uint256 roundId) {
        require(startTime < endTime, "GrantVoting: invalid time range");
        require(projectIds.length > 0, "GrantVoting: no projects provided");

        roundId = nextRoundId++;
        VotingRound storage round = votingRounds[roundId];
        round.id = roundId;
        round.startTime = startTime;
        round.endTime = endTime;
        round.snapshotBlock = uint48(block.number);
        round.finalized = false;
        round.exists = true;

        for (uint256 i = 0; i < projectIds.length; i++) {
            uint256 projectId = projectIds[i];
            require(registry.isProjectActive(projectId), "GrantVoting: inactive project");
            require(registry.isProjectApproved(projectId), "GrantVoting: unapproved project");
            require(!isProjectEligible[roundId][projectId], "GrantVoting: duplicate project");
            isProjectEligible[roundId][projectId] = true;
            eligibleProjects[roundId].push(projectId);
        }

        emit VotingRoundCreated(roundId, startTime, endTime, round.snapshotBlock);
    }

    function vote(uint256 roundId, uint256 projectId, uint256 amount) external {
        _vote(roundId, projectId, amount);
    }

    function voteBatch(
        uint256 roundId,
        uint256[] calldata projectIds,
        uint256[] calldata amounts
    ) external {
        require(projectIds.length == amounts.length, "GrantVoting: length mismatch");
        require(projectIds.length > 0, "GrantVoting: empty vote batch");

        VotingRound storage round = _getExistingRound(roundId);
        _requireRoundOpen(round);

        uint256 totalToUse;
        for (uint256 i = 0; i < projectIds.length; i++) {
            uint256 projectId = projectIds[i];
            uint256 amount = amounts[i];
            require(isProjectEligible[roundId][projectId], "GrantVoting: invalid project");
            require(amount > 0, "GrantVoting: amount = 0");
            totalToUse += amount;
            projectVotes[roundId][projectId] += amount;
            emit Voted(roundId, projectId, msg.sender, amount);
        }

        uint256 availablePower = getVotingPower(roundId, msg.sender);
        require(
            usedVotingPower[roundId][msg.sender] + totalToUse <= availablePower,
            "GrantVoting: insufficient voting power"
        );
        usedVotingPower[roundId][msg.sender] += totalToUse;
    }

    function finalizeRound(uint256 roundId) external onlyOwner {
        VotingRound storage round = _getExistingRound(roundId);
        require(!round.finalized, "GrantVoting: already finalized");
        require(block.timestamp > round.endTime, "GrantVoting: round still active");

        round.finalized = true;
        emit VotingRoundFinalized(roundId);
    }

    function getVotingPower(uint256 roundId, address voter) public view returns (uint256) {
        VotingRound storage round = _getExistingRound(roundId);
        return token.getPastVotes(voter, uint256(round.snapshotBlock));
    }

    function getRemainingVotingPower(uint256 roundId, address voter) external view returns (uint256) {
        return getVotingPower(roundId, voter) - usedVotingPower[roundId][voter];
    }

    function getProjectVotes(uint256 roundId, uint256 projectId) external view returns (uint256) {
        return projectVotes[roundId][projectId];
    }

    function getEligibleProjects(uint256 roundId) external view returns (uint256[] memory) {
        return eligibleProjects[roundId];
    }

    function getWinningProjects(uint256 roundId) external view returns (uint256[] memory sortedProjectIds) {
        sortedProjectIds = eligibleProjects[roundId];
        uint256 len = sortedProjectIds.length;

        for (uint256 i = 0; i < len; i++) {
            for (uint256 j = i + 1; j < len; j++) {
                if (projectVotes[roundId][sortedProjectIds[j]] > projectVotes[roundId][sortedProjectIds[i]]) {
                    uint256 tmp = sortedProjectIds[i];
                    sortedProjectIds[i] = sortedProjectIds[j];
                    sortedProjectIds[j] = tmp;
                }
            }
        }
    }

    function _vote(uint256 roundId, uint256 projectId, uint256 amount) internal {
        require(amount > 0, "GrantVoting: amount = 0");
        VotingRound storage round = _getExistingRound(roundId);
        _requireRoundOpen(round);
        require(isProjectEligible[roundId][projectId], "GrantVoting: invalid project");

        uint256 availablePower = getVotingPower(roundId, msg.sender);
        require(
            usedVotingPower[roundId][msg.sender] + amount <= availablePower,
            "GrantVoting: insufficient voting power"
        );

        usedVotingPower[roundId][msg.sender] += amount;
        projectVotes[roundId][projectId] += amount;

        emit Voted(roundId, projectId, msg.sender, amount);
    }

    function _requireRoundOpen(VotingRound storage round) internal view {
        require(round.exists, "GrantVoting: round not found");
        require(!round.finalized, "GrantVoting: round finalized");
        require(block.timestamp >= round.startTime, "GrantVoting: round not started");
        require(block.timestamp <= round.endTime, "GrantVoting: round ended");
    }

    function _getExistingRound(uint256 roundId)
        internal
        view
        returns (VotingRound storage round)
    {
        round = votingRounds[roundId];
        require(round.exists, "GrantVoting: round not found");
    }
}
