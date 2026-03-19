// SPDX-License-Identifier: MIT
pragma solidity ^0.8.25;

import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {Pausable} from "@openzeppelin/contracts/utils/Pausable.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

interface IGrantTokenForCrowdsale {
    function mint(address to, uint256 amount) external;
    function forceBurn(address from, uint256 amount) external;
}

interface IGrantTreasuryForCrowdsale {
    function deposit() external payable;
}

contract GrantCrowdsale is Ownable, Pausable, ReentrancyGuard {
    IGrantTokenForCrowdsale public immutable token;
    IGrantTreasuryForCrowdsale public immutable treasury;

    uint256 public rate; // 1 ETH = rate tokens (18 decimals aware)
    uint256 public softCap;
    uint256 public hardCap;
    uint256 public startTime;
    uint256 public endTime;

    uint256 public weiRaised;
    uint256 public tokensSold;
    bool public finalized;

    mapping(address => uint256) public contributions;
    mapping(address => uint256) public purchasedTokens;

    event SaleStarted(uint256 startTime, uint256 endTime);
    event TokensPurchased(address indexed buyer, uint256 weiAmount, uint256 tokenAmount);
    event SaleFinalized(uint256 weiRaised, bool softCapReached);
    event RefundClaimed(address indexed buyer, uint256 amount);
    event RateUpdated(uint256 oldRate, uint256 newRate);
    event CapsUpdated(uint256 softCap, uint256 hardCap);

    modifier onlyWhileOpen() {
        require(!finalized, "GrantCrowdsale: already finalized");
        require(startTime != 0 && endTime != 0, "GrantCrowdsale: sale not configured");
        require(block.timestamp >= startTime, "GrantCrowdsale: sale not started");
        require(block.timestamp <= endTime, "GrantCrowdsale: sale ended");
        _;
    }

    constructor(
        address initialOwner,
        address tokenAddress,
        address treasuryAddress,
        uint256 initialRate,
        uint256 initialSoftCap,
        uint256 initialHardCap
    ) Ownable(initialOwner) {
        require(tokenAddress != address(0), "GrantCrowdsale: invalid token");
        require(treasuryAddress != address(0), "GrantCrowdsale: invalid treasury");
        require(initialRate > 0, "GrantCrowdsale: rate = 0");
        require(initialHardCap > 0, "GrantCrowdsale: hardCap = 0");
        require(initialSoftCap <= initialHardCap, "GrantCrowdsale: softCap > hardCap");

        token = IGrantTokenForCrowdsale(tokenAddress);
        treasury = IGrantTreasuryForCrowdsale(treasuryAddress);
        rate = initialRate;
        softCap = initialSoftCap;
        hardCap = initialHardCap;
    }

    receive() external payable {
        buyTokens();
    }

    function startSale(uint256 newStartTime, uint256 newEndTime) external onlyOwner {
        require(startTime == 0, "GrantCrowdsale: sale already started once");
        require(newStartTime < newEndTime, "GrantCrowdsale: invalid time range");
        require(newEndTime > block.timestamp, "GrantCrowdsale: endTime in past");

        startTime = newStartTime;
        endTime = newEndTime;

        emit SaleStarted(newStartTime, newEndTime);
    }

    function buyTokens() public payable nonReentrant whenNotPaused onlyWhileOpen {
        require(msg.value > 0, "GrantCrowdsale: zero ETH sent");
        require(weiRaised + msg.value <= hardCap, "GrantCrowdsale: hard cap exceeded");

        uint256 tokenAmount = getTokenAmount(msg.value);

        weiRaised += msg.value;
        tokensSold += tokenAmount;
        contributions[msg.sender] += msg.value;
        purchasedTokens[msg.sender] += tokenAmount;

        token.mint(msg.sender, tokenAmount);

        emit TokensPurchased(msg.sender, msg.value, tokenAmount);
    }

    function finalizeSale() external onlyOwner nonReentrant {
        require(!finalized, "GrantCrowdsale: already finalized");
        require(
            (endTime != 0 && block.timestamp > endTime) || weiRaised == hardCap,
            "GrantCrowdsale: sale still active"
        );

        finalized = true;
        bool softCapReached = weiRaised >= softCap;

        if (softCapReached && address(this).balance > 0) {
            treasury.deposit{value: address(this).balance}();
        }

        emit SaleFinalized(weiRaised, softCapReached);
    }

    function claimRefund() external nonReentrant {
        require(finalized, "GrantCrowdsale: not finalized");
        require(weiRaised < softCap, "GrantCrowdsale: soft cap reached");

        uint256 refundAmount = contributions[msg.sender];
        uint256 refundTokenAmount = purchasedTokens[msg.sender];
        require(refundAmount > 0, "GrantCrowdsale: nothing to refund");
        require(refundTokenAmount > 0, "GrantCrowdsale: no purchased tokens");

        contributions[msg.sender] = 0;
        purchasedTokens[msg.sender] = 0;
        token.forceBurn(msg.sender, refundTokenAmount);

        (bool success, ) = payable(msg.sender).call{value: refundAmount}("");
        require(success, "GrantCrowdsale: refund failed");

        emit RefundClaimed(msg.sender, refundAmount);
    }

    function getTokenAmount(uint256 weiAmount) public view returns (uint256) {
        return weiAmount * rate;
    }

    function setRate(uint256 newRate) external onlyOwner {
        require(newRate > 0, "GrantCrowdsale: rate = 0");
        emit RateUpdated(rate, newRate);
        rate = newRate;
    }

    function setCaps(uint256 newSoftCap, uint256 newHardCap) external onlyOwner {
        require(newHardCap > 0, "GrantCrowdsale: hardCap = 0");
        require(newSoftCap <= newHardCap, "GrantCrowdsale: softCap > hardCap");
        require(weiRaised <= newHardCap, "GrantCrowdsale: hardCap below raised amount");

        softCap = newSoftCap;
        hardCap = newHardCap;
        emit CapsUpdated(newSoftCap, newHardCap);
    }

    function pauseSale() external onlyOwner {
        _pause();
    }

    function resumeSale() external onlyOwner {
        _unpause();
    }
}
