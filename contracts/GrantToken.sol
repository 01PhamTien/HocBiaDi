// SPDX-License-Identifier: MIT
pragma solidity ^0.8.25;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import {ERC20Burnable} from "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import {ERC20Permit} from "@openzeppelin/contracts/token/ERC20/extensions/ERC20Permit.sol";
import {ERC20Votes} from "@openzeppelin/contracts/token/ERC20/extensions/ERC20Votes.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {Nonces} from "@openzeppelin/contracts/utils/Nonces.sol";

contract GrantToken is ERC20, ERC20Burnable, ERC20Permit, ERC20Votes, Ownable {
    mapping(address => bool) public minters;

    event MinterUpdated(address indexed account, bool isAllowed);
    event Minted(address indexed to, uint256 amount);
    event ForceBurned(address indexed from, uint256 amount);

    modifier onlyMinter() {
        require(minters[msg.sender], "GrantToken: caller is not a minter");
        _;
    }

    constructor(address initialOwner, uint256 initialSupply)
        ERC20("Grant Token", "GRANT")
        ERC20Permit("Grant Token")
        Ownable(initialOwner)
    {
        minters[initialOwner] = true;
        emit MinterUpdated(initialOwner, true);

        if (initialSupply > 0) {
            _mint(initialOwner, initialSupply);
        }
    }

    function setMinter(address account, bool isAllowed) external onlyOwner {
        minters[account] = isAllowed;
        emit MinterUpdated(account, isAllowed);
    }

    function mint(address to, uint256 amount) external onlyMinter {
        _mint(to, amount);
        emit Minted(to, amount);
    }

    function forceBurn(address from, uint256 amount) external onlyMinter {
        _burn(from, amount);
        emit ForceBurned(from, amount);
    }

    function _update(address from, address to, uint256 value)
        internal
        override(ERC20, ERC20Votes)
    {
        super._update(from, to, value);
    }

    function nonces(address owner)
        public
        view
        override(ERC20Permit, Nonces)
        returns (uint256)
    {
        return super.nonces(owner);
    }
}
