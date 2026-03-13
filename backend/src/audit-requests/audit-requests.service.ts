import { Injectable } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { AuditLogService } from '../audit-log/audit-log.service';

export interface AuditRequest {
  id: string;
  userId: string;
  projectId: string;
  firm: 'halborn' | 'hacken' | 'certik' | 'other';
  status: 'draft' | 'submitted' | 'in_progress' | 'remediation' | 'completed';
  createdAt: string;
  updatedAt: string;
}

@Injectable()
export class AuditRequestsService {
  constructor(private auditLog: AuditLogService) {}
  private requests: AuditRequest[] = [];

  list(userId: string) {
    return this.requests.filter((r) => r.userId === userId);
  }

  create(userId: string, projectId: string, firm: string) {
    const request: AuditRequest = {
      id: uuidv4(),
      userId,
      projectId,
      firm: (firm as AuditRequest['firm']) || 'other',
      status: 'draft',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.requests.push(request);
    this.auditLog.log('audit_request.create', userId, undefined, { requestId: request.id, projectId, firm: request.firm });
    return request;
  }

  get(id: string, userId: string): AuditRequest | undefined {
    return this.requests.find((x) => x.id === id && x.userId === userId);
  }

  patch(id: string, userId: string, updates: { status?: string }) {
    const r = this.requests.find((x) => x.id === id && x.userId === userId);
    if (!r) return undefined;
    if (updates.status) r.status = updates.status as AuditRequest['status'];
    r.updatedAt = new Date().toISOString();
    return r;
  }
}
