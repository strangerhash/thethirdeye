import { Injectable } from '@nestjs/common';

export interface AuditEntry {
  id: string;
  timestamp: string;
  action: string;
  userId?: string;
  email?: string;
  details?: Record<string, unknown>;
}

@Injectable()
export class AuditLogService {
  private readonly entries: AuditEntry[] = [];
  private idCounter = 0;

  log(action: string, userId?: string, email?: string, details?: Record<string, unknown>) {
    const entry: AuditEntry = {
      id: `log-${++this.idCounter}`,
      timestamp: new Date().toISOString(),
      action,
      userId,
      email,
      details,
    };
    this.entries.push(entry);
    return entry;
  }

  list(limit = 100): AuditEntry[] {
    return [...this.entries].reverse().slice(0, limit);
  }
}
