# Certora Formal Verification Runbook

This document outlines how to engage Certora for formal verification of critical protocol logic (treasury, oracle, lending core) as part of Phase 2 (Months 5–6).

## Scope

- **Treasury:** invariants on withdrawals, caps, and multi-sig flows.
- **Oracle:** price feed consistency, staleness, and manipulation bounds.
- **Lending core:** health factor invariants, liquidation correctness, reserve accounting.

## Prerequisites

- Solidity contracts and dependency tree (e.g. Foundry/Hardhat).
- High-level specification of critical invariants (in English or Certora specs).
- Certora Prover license (enterprise pricing ~$50–200K/yr).

## Engagement Steps

1. **Kickoff**
   - Schedule intro call with Certora.
   - Share repo access (or sanitized contract set) and list of contracts in scope.
   - Agree on priority: treasury → oracle → lending core.

2. **Invariant and Rule Writing**
   - Certora provides CVL (Certora Verification Language) templates.
   - Internal team or Certora writes rules for:
     - Treasury: `totalWithdrawn <= cap`, `onlyRoleCanWithdraw`, timelock ordering.
     - Oracle: `priceWithinBounds`, `maxStaleness`, no single-source manipulation.
     - Lending: `healthFactorInvariant`, `liquidationOnlyWhenUnhealthy`, reserve math.
   - Rules are version-controlled alongside contracts.

3. **Verification Runs**
   - Run Certora Prover in CI (or via Certora’s cloud):
     - `certoraRun Contract.sol:ContractName --verify Contract:Spec.spec`
   - Triage counterexamples; refine specs or fix contracts.
   - Target: all critical rules passing before mainnet deployment.

4. **Reporting**
   - Export verification reports (PDF/HTML) and attach to audit trail.
   - Track rule coverage and regressions in release process.

## Integration with TheThirdEye

- Store verification results (pass/fail, rule list) in MongoDB or project metadata.
- Surface “Formal verification: X/Y rules passed” on project and risk dashboards.
- Re-run verification on every contract change in CI where feasible.

## References

- [Certora Documentation](https://docs.certora.com/)
- Roadmap: Phase 2 Month 5–6 – Certora engagement for critical protocol logic.
