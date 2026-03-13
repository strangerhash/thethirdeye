# TheThirdEye - External Audit Engagement Runbook

## Phase 1 Month 2-3: First external audit (Halborn / Hacken)

### Objective
Engage one Tier-1 firm (Halborn or Hacken for cost efficiency, CertiK for brand) for a full smart contract audit and complete findings remediation.

### Firm options

| Firm    | Est. pricing   | Turnaround | Best for        |
|---------|----------------|------------|------------------|
| Halborn | $25K–$150K+    | 2–4 weeks | DeFi + exchange  |
| Hacken  | $8K–$60K       | 1–2 weeks | Cost/quality     |
| CertiK  | $15K–$100K+    | 5–10 days | Brand + Skynet  |

### Steps

1. **Scope**
   - List all contracts in scope (repo paths / artifact IDs).
   - Define out-of-scope (e.g. legacy, test mocks).
   - Share documentation and architecture with the firm.

2. **Request quote**
   - Send scope + docs to Halborn (https://halborn.com) or Hacken (https://hacken.io) or CertiK.
   - Request quote and timeline; confirm deliverables (report, re-audit of fixes).

3. **Contract & NDA**
   - Sign engagement letter and NDA.
   - Agree on report format (PDF, severity levels, remediation tracking).

4. **Kickoff**
   - Provide access: repo (read-only) or code bundle; docs; staging/testnet if needed.
   - Designate single point of contact (SPOC) for questions.

5. **During audit**
   - Respond to clarifications within 24–48h.
   - Do not merge scope-changing changes without notifying the firm.

6. **Report & remediation**
   - Receive draft report; triage Critical/High first.
   - Fix all Critical and High (or document risk acceptance with CISO).
   - Request re-audit of fixes if included in engagement.

7. **Sign-off**
   - Obtain final report and (if offered) certification/letter.
   - Publish audit summary (e.g. on Immunefi or project docs) as appropriate.

### Platform integration
- Use **Projects** in TheThirdEye to attach the audit report and link to findings.
- Use **Audit status** field: `pending_audit` → `in_progress` → `remediation` → `completed`.

### Checklist
- [ ] Scope document prepared
- [ ] Firm selected and quoted
- [ ] Contract and NDA signed
- [ ] Access granted (repo/bundle + docs)
- [ ] SPOC assigned
- [ ] Draft report received and triaged
- [ ] Critical/High remediated or accepted
- [ ] Re-audit (if any) completed
- [ ] Final report and sign-off obtained
