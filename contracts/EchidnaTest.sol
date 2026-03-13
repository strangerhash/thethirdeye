// SPDX-License-Identifier: MIT
// Echidna property-based fuzzing for SampleAudit

pragma solidity ^0.8.24;

import "./SampleAudit.sol";

contract EchidnaTest {
    SampleAudit token;
    address constant USER = address(0x1);

    constructor() {
        token = new SampleAudit(1000 ether);
    }

    // Property: total supply should never decrease (no unauthorized burns)
    function echidna_total_supply_never_decreases() public view returns (bool) {
        return token.totalSupply() >= 1000 ether;
    }

    // Property: user balance should be <= total supply
    function echidna_balance_le_total_supply() public view returns (bool) {
        return token.balanceOf(USER) <= token.totalSupply();
    }
}
