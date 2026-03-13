# Incident Response Runbook

This runbook defines how TheThirdEye handles security incidents and aligns with the platform’s **Layer 3 Risk Engine** (Alert Classification P1–P4) and **Incident Response Automation** (playbooks, war room, post-mortem).

## Alert Classification (P1–P4)

| Severity | Meaning | Response target |
|----------|---------|------------------|
| **P1 – Critical** | Active exploit, protocol pause, or imminent loss of funds | War room immediately; consider emergency pause |
| **P2 – High** | Large unusual transfer, oracle anomaly, or suspected attack | Triage within minutes; escalate to P1 if confirmed |
| **P3 – Medium** | Governance/config anomaly, suspicious pattern | Review within hours |
| **P4 – Low** | Informational; noise or known benign | Log; tune detection to reduce noise |

Alerts can originate from:

- **Defender** (OpenZeppelin Defender webhooks) – mapped to P1–P4 from critical/error/warning/info
- **Forta** – bot findings (integrate via webhook or polling)
- **Exchange** – order book / trade anomalies (Solidus-style)
- **Manual** – created from the Alerts dashboard

## On-Call and War Room

- **P1:** Assemble war room: Security Lead, Development Lead, DevOps. Use status channel and PagerDuty (if configured).
- **P2:** Security Lead or delegate triages; escalate to war room if attack confirmed.
- **On-call rotation:** Define in your ops tool (PagerDuty, Opsgenie). Ensure Defender and Forta can trigger incidents.

## API and Dashboard

- **Alerts API:** `GET /api/alerts`, `POST /api/alerts`, `PATCH /api/alerts/:id` (filter by severity, status, source). Create manual alerts and update status (open → acknowledged → mitigating → resolved/closed).
- **Playbooks API:** `GET /api/playbooks`, `GET /api/playbooks/:id` – list and view incident response playbooks by severity.
- **Dashboard:** Use the **Alerts** page (Security Lead, Security Analyst, Org Admin, Super Admin) to list, filter, create, and update alerts. Link alerts to playbooks where applicable.

## Playbooks (summary)

- **P1 – Critical:** Assemble war room → confirm → emergency pause if needed → notify → preserve evidence → post-mortem.
- **P2 – High:** Triage (attack vs benign) → escalate to P1 if attack → document and close if benign.
- **P3 – Medium:** Verify against governance → escalate to P2 if unauthorized.
- **P4 – Low:** Log and tune detection.

Full playbook steps are available via `GET /api/playbooks` and in the Alerts/Incidents UI.

## Post-Mortem and Compliance

- For P1/P2: Schedule blameless post-mortem within 48h; retain evidence for 7 years per compliance.
- Log all incident-related actions in the audit log (auth, status changes, and future playbook runs).

## Related

- **Monitoring:** Defender webhook `POST /api/webhooks/defender` creates an alert and forwards to PagerDuty when configured.
- **Risk dashboard:** `GET /api/risk-dashboard` for TVL and project/audit summary.
- **Audit log:** `GET /api/audit-log` (Super Admin / Org Admin) for action history.
