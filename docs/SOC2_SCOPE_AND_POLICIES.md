# SOC 2 Scope & Policy Baseline

## Phase 1 Month 3-4: Compliance baseline (Vanta)

### SOC 2 scope (definition)

**In scope**
- TheThirdEye platform (web app, API, backend services)
- User and project data
- Audit results and reports
- Authentication and access control
- Monitoring and alerting pipelines

**Out of scope (for initial scope)**
- Customer on-chain infrastructure (wallets, nodes)
- Third-party tools (Defender, PagerDuty, etc.) — assess via vendor risk

**Trust service criteria**
- Security: access control, encryption, change management, incident response
- Availability: uptime, capacity, incident response
- Confidentiality: handling of confidential data (audit reports, PII)

### Policy documents to create

1. **Information Security Policy** – overall security objectives and ownership
2. **Access Control Policy** – roles, MFA, least privilege, offboarding
3. **Change Management Policy** – code and infra changes, approvals
4. **Incident Response Policy** – classification, response, communication
5. **Vendor Management Policy** – selection and review of third parties
6. **Data Retention & Disposal** – retention periods, secure disposal

### Vanta integration

- Connect GitHub, AWS/GCP, Okta/similar, Jira, Slack for evidence.
- Map controls to SOC 2 (and optionally ISO 27001).
- Use continuous monitoring for control drift.
- Target: SOC 2 Type I readiness in 6–9 months; Type II after 12-month observation.

### Checklist

- [ ] SOC 2 scope document approved
- [ ] Policy documents drafted and published
- [ ] Vanta (or equivalent) account and integrations configured
- [ ] First vendor risk assessments completed for key vendors
