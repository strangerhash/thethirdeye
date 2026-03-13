import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get('health')
  health() {
    return { status: 'ok' };
  }

  @Get('api')
  apiInfo() {
    return {
      name: 'TheThirdEye API',
      version: '0.1.0',
      docs: 'REST APIs for projects, auth, risk dashboard, compliance, wallets, audit requests, bounty, exchange security, and automation. Use cookie or Bearer token for authenticated routes.',
      endpoints: [
        'GET/POST /api/auth/*',
        'GET/POST /api/projects/*',
        'GET /api/risk-dashboard',
        'GET /api/compliance/scope',
        'GET/POST /api/automation/control-validation',
        'GET /api/wallets/*',
        'GET/POST /api/audit-requests/*',
        'GET/POST /api/bounty/*',
        'POST /api/exchange-security/events/trade',
        'GET /api/exchange-security/orderbook/:symbol/anomaly',
        'GET /api/risk-dashboard/ml-anomaly',
        'GET /api/audit-log (Super Admin / Org Admin)',
        'GET/POST/PATCH /api/alerts (P1–P4 severity, Security roles)',
        'GET /api/playbooks',
        'GET /metrics (Prometheus)',
      ],
    };
  }
}
