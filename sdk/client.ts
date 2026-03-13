/**
 * TheThirdEye API client for internal teams.
 * Use with JWT (Bearer) or cookie in same-origin browser.
 */

export type RiskSummary = {
  totalProjects: number;
  pendingAudits: number;
  completedAudits: number;
  tvlUsd: number | null;
};

export type ControlValidation = {
  lastRun: string;
  passed: number;
  failed: number;
  total: number;
  compliancePostureScore: number;
  driftDetected: boolean;
  details?: { control: string; status: 'pass' | 'fail'; message?: string }[];
};

export type ClientOptions = {
  token?: string;
  credentials?: RequestCredentials;
};

export class TheThirdEyeClient {
  constructor(
    private baseUrl: string,
    private options: ClientOptions = {}
  ) {}

  private async request<T>(path: string, init: RequestInit = {}): Promise<T> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...((init.headers as Record<string, string>) ?? {}),
    };
    if (this.options.token) headers['Authorization'] = `Bearer ${this.options.token}`;
    const res = await fetch(`${this.baseUrl.replace(/\/$/, '')}${path}`, {
      ...init,
      credentials: this.options.credentials ?? 'include',
      headers,
    });
    if (!res.ok) throw new Error(`API ${res.status}: ${await res.text()}`);
    return res.json() as Promise<T>;
  }

  async getApiInfo() {
    return this.request<{ name: string; version: string; endpoints: string[] }>('/api');
  }

  async getRiskSummary() {
    const data = await this.request<{ summary: RiskSummary }>('/api/risk-dashboard');
    return data.summary;
  }

  async getControlValidation() {
    return this.request<ControlValidation>('/api/automation/control-validation');
  }

  async runControlValidation() {
    return this.request<ControlValidation>('/api/automation/control-validation', { method: 'POST' });
  }
}
