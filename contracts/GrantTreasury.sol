// SPDX-License-Identifier: MIT
pragma solidity ^0.8.25;

import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {Pausable} from "@openzeppelin/contracts/utils/Pausable.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

interface IProjectRegistryForTreasury {
    function getProjectBasic(uint256 projectId)
        external
        view
        returns (
            address payable recipient,
            uint256 requestedAmount,
            bool active,
            bool approved
        );
}

contract GrantTreasury is Ownable, Pausable, ReentrancyGuard {
    IProjectRegistryForTreasury public immutable registry;
    mapping(address => bool) public managers;

    mapping(uint256 => uint256) public allocatedAmount;
    mapping(uint256 => uint256) public releasedAmount;
    uint256 public totalAllocated;
    uint256 public totalReleased;

    struct Disbursement {
        uint256 projectId;
        address recipient;
        uint256 amount;
        uint256 timestamp;
        string note;
    }

    Disbursement[] private disbursements;

    event ManagerUpdated(address indexed account, bool isAllowed);
    event FundsDeposited(address indexed from, uint256 amount);
    event FundsAllocated(uint256 indexed projectId, uint256 amount);
    event FundsReleased(
        uint256 indexed projectId,
        address indexed recipient,
        uint256 amount,
        string note
    );

    modifier onlyManager() {
        require(managers[msg.sender], "GrantTreasury: caller is not manager");
        _;
    }

    constructor(address initialOwner, address registryAddress) Ownable(initialOwner) {
        require(registryAddress != address(0), "GrantTreasury: invalid registry");
        registry = IProjectRegistryForTreasury(registryAddress);
        managers[initialOwner] = true;
        emit ManagerUpdated(initialOwner, true);
    }

    receive() external payable whenNotPaused {
        emit FundsDeposited(msg.sender, msg.value);
    }

    function deposit() external payable whenNotPaused {
        emit FundsDeposited(msg.sender, msg.value);
    }

    function setManager(address account, bool isAllowed) external onlyOwner {
        managers[account] = isAllowed;
        emit ManagerUpdated(account, isAllowed);
    }

    function allocateFunds(uint256 projectId, uint256 amount) external onlyManager whenNotPaused {
        require(amount > 0, "GrantTreasury: amount = 0");

        (, uint256 requestedAmount, bool active, bool approved) = registry.getProjectBasic(projectId);
        require(active, "GrantTreasury: inactive project");
        require(approved, "GrantTreasury: project not approved");
        require(
            allocatedAmount[projectId] + amount <= requestedAmount,
            "GrantTreasury: exceeds requested amount"
        );
        require(amount <= getAvailableToAllocate(), "GrantTreasury: insufficient free balance");

        allocatedAmount[projectId] += amount;
        totalAllocated += amount;

        emit FundsAllocated(projectId, amount);
    }

    function releaseFunds(uint256 projectId, uint256 amount, string calldata note)
        external
        onlyManager
        whenNotPaused
        nonReentrant
    {
        require(amount > 0, "GrantTreasury: amount = 0");

        (address payable recipient, , bool active, bool approved) = registry.getProjectBasic(projectId);
        require(active, "GrantTreasury: inactive project");
        require(approved, "GrantTreasury: project not approved");
        require(
            releasedAmount[projectId] + amount <= allocatedAmount[projectId],
            "GrantTreasury: exceeds allocated amount"
        );
        require(address(this).balance >= amount, "GrantTreasury: insufficient balance");

        releasedAmount[projectId] += amount;
        totalReleased += amount;
        disbursements.push(
            Disbursement({
                projectId: projectId,
                recipient: recipient,
                amount: amount,
                timestamp: block.timestamp,
                note: note
            })
        );

        (bool success, ) = recipient.call{value: amount}("");
        require(success, "GrantTreasury: transfer failed");

        emit FundsReleased(projectId, recipient, amount, note);
    }

    function getTreasuryBalance() external view returns (uint256) {
        return address(this).balance;
    }

    function getAvailableToAllocate() public view returns (uint256) {
        uint256 reservedButNotReleased = totalAllocated - totalReleased;
        return address(this).balance - reservedButNotReleased;
    }

    function getDisbursementCount() external view returns (uint256) {
        return disbursements.length;
    }

    function getDisbursement(uint256 index) external view returns (Disbursement memory) {
        require(index < disbursements.length, "GrantTreasury: invalid index");
        return disbursements[index];
    }

    function pause() external onlyOwner {
        _pause();
    }

    function unpause() external onlyOwner {
        _unpause();
    }
}
