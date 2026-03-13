import { Injectable } from '@nestjs/common';

export interface ComplianceScope {
  soc2InScope?: string[];
  soc2OutOfScope?: string[];
  policies?: { name: string; url?: string; updatedAt?: string }[];
}

@Injectable()
export class ComplianceService {
  private scope: ComplianceScope = {
    soc2InScope: [
      'Platform web app',
      'API and backend',
      'User and project data',
      'Audit results',
      'Auth and access control',
      'Monitoring pipelines',
    ],
    soc2OutOfScope: ['Customer on-chain infrastructure', 'Third-party tools (vendor risk separate)'],
    policies: [
      { name: 'Information Security Policy', updatedAt: new Date().toISOString() },
      { name: 'Access Control Policy', updatedAt: new Date().toISOString() },
      { name: 'Incident Response Policy', updatedAt: new Date().toISOString() },
    ],
  };

  getScope() {
    return this.scope;
  }

  putScope(updates: Partial<ComplianceScope>) {
    if (updates.soc2InScope) this.scope.soc2InScope = updates.soc2InScope;
    if (updates.soc2OutOfScope) this.scope.soc2OutOfScope = updates.soc2OutOfScope;
    if (updates.policies) this.scope.policies = updates.policies;
    return this.scope;
  }
}
