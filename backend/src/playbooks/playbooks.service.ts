import { Injectable } from '@nestjs/common';

export type SeverityLevel = 'P1' | 'P2' | 'P3' | 'P4';

export interface Playbook {
  id: string;
  name: string;
  description: string;
  severityLevels: SeverityLevel[];
  steps: string[];
  createdAt: string;
  updatedAt: string;
}

@Injectable()
export class PlaybooksService {
  private readonly playbooks: Playbook[] = [
    {
      id: 'pb-p1-critical',
      name: 'P1 Critical – Active Exploit / Protocol Pause',
      description: 'Suspected active exploit or protocol pause. Immediate war room and pause if needed.',
      severityLevels: ['P1'],
      steps: [
        '1. Assemble war room (Security Lead, Dev Lead, DevOps).',
        '2. Confirm incident (check chain, Defender, Forta).',
        '3. If confirmed: trigger emergency pause per contract (or multisig).',
        '4. Notify stakeholders and post in status channel.',
        '5. Preserve evidence (tx hashes, logs, state).',
        '6. Begin post-mortem draft; schedule blameless review within 48h.',
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: 'pb-p2-high',
      name: 'P2 High – Large Unusual Transfer / Oracle Anomaly',
      description: 'Large transfer or oracle anomaly requiring rapid triage.',
      severityLevels: ['P2'],
      steps: [
        '1. Triage: confirm if attack or legitimate (OTC, migration).',
        '2. If suspicious: escalate to P1 and follow critical playbook.',
        '3. If benign: document and close; optionally notify compliance.',
        '4. Update runbook if new pattern identified.',
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: 'pb-p3-medium',
      name: 'P3 Medium – Governance / Config Anomaly',
      description: 'Governance or configuration change that may need review.',
      severityLevels: ['P3'],
      steps: [
        '1. Verify change against governance logs and proposals.',
        '2. If unauthorized: escalate to P2 and involve Security Lead.',
        '3. If authorized: document and close.',
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: 'pb-p4-low',
      name: 'P4 Low – Informational / Noise',
      description: 'Informational alerts; review for tuning and false positives.',
      severityLevels: ['P4'],
      steps: [
        '1. Log and optionally add to weekly review.',
        '2. Tune detection rules to reduce noise if recurring.',
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ];

  list(): Playbook[] {
    return [...this.playbooks];
  }

  get(id: string): Playbook | undefined {
    return this.playbooks.find((p) => p.id === id);
  }
}
