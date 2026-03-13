import { Injectable } from '@nestjs/common';

const DEFENDER_WEBHOOK_SECRET = process.env.DEFENDER_WEBHOOK_SECRET || '';
const PAGERDUTY_INTEGRATION_KEY = process.env.PAGERDUTY_INTEGRATION_KEY || '';

export interface DefenderAlert {
  type?: string;
  alertId?: string;
  transaction?: { to?: string; value?: string; hash?: string };
  matchReasons?: unknown[];
}

@Injectable()
export class MonitoringService {
  async verifyDefenderWebhook(payload: string, signature: string): Promise<boolean> {
    if (!DEFENDER_WEBHOOK_SECRET) return true;
    const crypto = await import('crypto');
    const expected = crypto.createHmac('sha256', DEFENDER_WEBHOOK_SECRET).update(payload).digest('hex');
    return signature === expected;
  }

  processDefenderAlert(body: DefenderAlert): { severity: 'critical' | 'error' | 'warning'; summary: string } {
    const type = (body.type || 'alert').toLowerCase();
    const value = body.transaction?.value ? BigInt(body.transaction.value) : 0n;
    const largeTransferThreshold = 500_000n * 10n ** 18n;
    if (type.includes('pause') || type.includes('admin')) {
      return { severity: 'critical', summary: `Defender: ${type} - Admin/Pause event detected` };
    }
    if (value >= largeTransferThreshold) {
      return { severity: 'error', summary: `Defender: Large transfer detected (${body.transaction?.hash || 'unknown'})` };
    }
    return { severity: 'warning', summary: `Defender: ${type} - ${body.transaction?.hash || body.alertId || 'event'}` };
  }

  async forwardToPagerDuty(
    severity: 'critical' | 'error' | 'warning' | 'info',
    summary: string,
    details?: Record<string, unknown>,
  ): Promise<boolean> {
    if (!PAGERDUTY_INTEGRATION_KEY) return false;
    try {
      const res = await fetch('https://events.pagerduty.com/v2/enqueue', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          routing_key: PAGERDUTY_INTEGRATION_KEY,
          event_action: severity === 'critical' || severity === 'error' ? 'trigger' : 'acknowledge',
          payload: { summary, severity, custom_details: details || {} },
        }),
      });
      return res.ok;
    } catch {
      return false;
    }
  }
}
