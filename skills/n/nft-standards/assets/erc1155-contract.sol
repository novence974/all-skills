// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/// @notice Starter template for the nft-standards skill. Audit before any deployment.
contract Erc1155Contract {
    address public owner;
    constructor() { owner = msg.sender; }
}
