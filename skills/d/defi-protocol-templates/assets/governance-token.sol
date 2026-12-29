// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/// @notice Starter template for the defi-protocol-templates skill. Audit before any deployment.
contract GovernanceToken {
    address public owner;
    constructor() { owner = msg.sender; }
}
