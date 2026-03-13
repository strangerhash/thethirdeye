import { Controller, Post, Req, Headers, UnauthorizedException } from '@nestjs/common';
import { Request } from 'express';
import { AlertsService } from '../alerts/alerts.service';
import { MonitoringService } from './monitoring.service';

@Controller('api')
export class MonitoringController {
  constructor(
    private monitoring: MonitoringService,
    private alerts: AlertsService,
  ) {}

  @Post('webhooks/defender')
  async defender(@Req() req: Request, @Headers('x-defender-signature') signature: string) {
    const raw = typeof req.body === 'string' ? req.body : JSON.stringify(req.body);
    const ok = await this.monitoring.verifyDefenderWebhook(raw, signature || '');
    if (!ok) throw new UnauthorizedException('Invalid signature');
    const body = typeof req.body === 'object' ? req.body : JSON.parse(raw);
    const { severity, summary } = this.monitoring.processDefenderAlert(body);
    const alertSeverity = this.alerts.mapSeverityFromDefender(severity);
    this.alerts.create({
      severity: alertSeverity,
      source: 'defender',
      title: summary,
      description: body.transaction?.hash ? `Tx: ${body.transaction.hash}` : undefined,
      metadata: { defenderAlert: body },
    });
    await this.monitoring.forwardToPagerDuty(severity, summary, { defenderAlert: body });
    return { received: true };
  }

  @Post('webhooks/pagerduty')
  pagerduty() {
    return { received: true };
  }
}
