import { Injectable } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';

export type AlertSeverity = 'P1' | 'P2' | 'P3' | 'P4';
export type AlertStatus = 'open' | 'acknowledged' | 'mitigating' | 'resolved' | 'closed';
export type AlertSource = 'defender' | 'forta' | 'exchange' | 'manual' | 'other';

export interface Alert {
  id: string;
  severity: AlertSeverity;
  status: AlertStatus;
  source: AlertSource;
  title: string;
  description?: string;
  projectId?: string;
  playbookId?: string;
  metadata?: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  acknowledgedAt?: string;
  resolvedAt?: string;
}

@Injectable()
export class AlertsService {
  private readonly alerts: Alert[] = [];

  list(filters?: { severity?: AlertSeverity; status?: AlertStatus; source?: AlertSource }): Alert[] {
    let list = [...this.alerts].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    if (filters?.severity) list = list.filter((a) => a.severity === filters.severity);
    if (filters?.status) list = list.filter((a) => a.status === filters.status);
    if (filters?.source) list = list.filter((a) => a.source === filters.source);
    return list;
  }

  create(data: {
    severity: AlertSeverity;
    source: AlertSource;
    title: string;
    description?: string;
    projectId?: string;
    playbookId?: string;
    metadata?: Record<string, unknown>;
  }): Alert {
    const now = new Date().toISOString();
    const alert: Alert = {
      id: uuidv4(),
      severity: data.severity,
      status: 'open',
      source: data.source,
      title: data.title,
      description: data.description,
      projectId: data.projectId,
      playbookId: data.playbookId,
      metadata: data.metadata,
      createdAt: now,
      updatedAt: now,
    };
    this.alerts.push(alert);
    return alert;
  }

  get(id: string): Alert | undefined {
    return this.alerts.find((a) => a.id === id);
  }

  patch(id: string, updates: { status?: AlertStatus }): Alert | undefined {
    const alert = this.alerts.find((a) => a.id === id);
    if (!alert) return undefined;
    const now = new Date().toISOString();
    if (updates.status) {
      alert.status = updates.status;
      if (updates.status === 'acknowledged' || updates.status === 'mitigating') alert.acknowledgedAt = alert.acknowledgedAt || now;
      if (updates.status === 'resolved' || updates.status === 'closed') alert.resolvedAt = now;
    }
    alert.updatedAt = now;
    return alert;
  }

  mapSeverityFromDefender(severity: 'critical' | 'error' | 'warning' | 'info'): AlertSeverity {
    switch (severity) {
      case 'critical': return 'P1';
      case 'error': return 'P2';
      case 'warning': return 'P3';
      default: return 'P4';
    }
  }
}
