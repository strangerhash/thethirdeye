# Immunefi Bug Bounty Setup

## Phase 1 Month 3: Launch bug bounty program

### Objective
Set up Immunefi program with $50K–$200K bounty pool and Managed Triage option.

### Steps

1. **Register at Immunefi**
   - Go to https://immunefi.com and create a project account.
   - Complete project and scope (contracts, assets, in-scope/out-of-scope).

2. **Define scope**
   - List in-scope contracts (addresses + repo).
   - Define assets at risk (USD or token).
   - Set out-of-scope (e.g. frontend, third-party contracts).

3. **Set bounty tiers**
   - Critical: e.g. $10K–$100K+ (e.g. 10% of funds at risk cap).
   - High: e.g. $5K–$50K.
   - Medium: e.g. $1K–$10K.
   - Low/Info: discretionary.
   - Average critical payout 2024: ~$46K.

4. **Managed Triage (optional)**
   - Enable Immunefi triage to validate and filter reports.
   - Reduces noise and speeds up response.

5. **Launch**
   - Publish program page.
   - Link from project docs and security policy.
   - Add `IMMUNEFI_PROGRAM_URL` to platform config for dashboard link.

### Platform integration
- Store `immunefi_program_url` and `bounty_pool_usd` in org/project settings.
- Dashboard can show “Bug bounty” card with link and pool size.

### Checklist
- [ ] Immunefi account and project created
- [ ] Scope and assets defined
- [ ] Bounty tiers set ($50K–$200K pool recommended)
- [ ] Managed Triage enabled (optional)
- [ ] Program page live and linked
