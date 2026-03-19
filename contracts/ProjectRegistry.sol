// SPDX-License-Identifier: MIT
pragma solidity ^0.8.25;

import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

contract ProjectRegistry is Ownable {
    struct Project {
        uint256 id;
        string name;
        string description;
        string metadataURI;
        address payable recipient;
        uint256 requestedAmount;
        bool active;
        bool approved;
        bool exists;
    }

    uint256 public nextProjectId = 1;
    uint256[] private allProjectIds;
    mapping(uint256 => Project) private projects;

    event ProjectAdded(
        uint256 indexed projectId,
        string name,
        address indexed recipient,
        uint256 requestedAmount
    );
    event ProjectUpdated(uint256 indexed projectId);
    event ProjectStatusChanged(uint256 indexed projectId, bool active);
    event ProjectApprovalChanged(uint256 indexed projectId, bool approved);

    constructor(address initialOwner) Ownable(initialOwner) {}

    function addProject(
        string calldata name,
        string calldata description,
        string calldata metadataURI,
        address payable recipient,
        uint256 requestedAmount
    ) external onlyOwner returns (uint256 projectId) {
        require(bytes(name).length > 0, "ProjectRegistry: empty name");
        require(recipient != address(0), "ProjectRegistry: invalid recipient");
        require(requestedAmount > 0, "ProjectRegistry: requestedAmount = 0");

        projectId = nextProjectId++;
        projects[projectId] = Project({
            id: projectId,
            name: name,
            description: description,
            metadataURI: metadataURI,
            recipient: recipient,
            requestedAmount: requestedAmount,
            active: true,
            approved: false,
            exists: true
        });
        allProjectIds.push(projectId);

        emit ProjectAdded(projectId, name, recipient, requestedAmount);
    }

    function updateProject(
        uint256 projectId,
        string calldata name,
        string calldata description,
        string calldata metadataURI,
        address payable recipient,
        uint256 requestedAmount
    ) external onlyOwner {
        Project storage project = _getExistingProject(projectId);
        require(recipient != address(0), "ProjectRegistry: invalid recipient");
        require(requestedAmount > 0, "ProjectRegistry: requestedAmount = 0");

        project.name = name;
        project.description = description;
        project.metadataURI = metadataURI;
        project.recipient = recipient;
        project.requestedAmount = requestedAmount;

        emit ProjectUpdated(projectId);
    }

    function setProjectActive(uint256 projectId, bool active) external onlyOwner {
        Project storage project = _getExistingProject(projectId);
        project.active = active;
        emit ProjectStatusChanged(projectId, active);
    }

    function setProjectApproval(uint256 projectId, bool approved) external onlyOwner {
        Project storage project = _getExistingProject(projectId);
        project.approved = approved;
        emit ProjectApprovalChanged(projectId, approved);
    }

    function getProject(uint256 projectId) external view returns (Project memory) {
        return _getExistingProject(projectId);
    }

    function getAllProjectIds() external view returns (uint256[] memory) {
        return allProjectIds;
    }

    function exists(uint256 projectId) external view returns (bool) {
        return projects[projectId].exists;
    }

    function isProjectActive(uint256 projectId) external view returns (bool) {
        Project storage project = projects[projectId];
        return project.exists && project.active;
    }

    function isProjectApproved(uint256 projectId) external view returns (bool) {
        Project storage project = projects[projectId];
        return project.exists && project.approved;
    }

    function getProjectBasic(uint256 projectId)
        external
        view
        returns (
            address payable recipient,
            uint256 requestedAmount,
            bool active,
            bool approved
        )
    {
        Project storage project = _getExistingProject(projectId);
        return (project.recipient, project.requestedAmount, project.active, project.approved);
    }

    function _getExistingProject(uint256 projectId)
        internal
        view
        returns (Project storage project)
    {
        project = projects[projectId];
        require(project.exists, "ProjectRegistry: project not found");
    }
}
