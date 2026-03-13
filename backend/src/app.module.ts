import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { AppController } from './app.controller';
import { DbModule } from './db/db.module';
import { AuthModule } from './auth/auth.module';
import { ProjectsModule } from './projects/projects.module';
import { MonitoringModule } from './monitoring/monitoring.module';
import { WalletsModule } from './wallets/wallets.module';
import { AuditRequestsModule } from './audit-requests/audit-requests.module';
import { BountyModule } from './bounty/bounty.module';
import { ComplianceModule } from './compliance/compliance.module';
import { RiskDashboardModule } from './risk-dashboard/risk-dashboard.module';
import { ExchangeSecurityModule } from './exchange-security/exchange-security.module';
import { AutomationModule } from './automation/automation.module';
import { AuditLogModule } from './audit-log/audit-log.module';
import { AlertsModule } from './alerts/alerts.module';
import { PlaybooksModule } from './playbooks/playbooks.module';
import { MetricsController } from './metrics/metrics.controller';

@Module({
  imports: [
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'thethirdeye-dev-secret-change-in-production',
      signOptions: { expiresIn: '7d' },
    }),
    DbModule,
    AuthModule,
    ProjectsModule,
    MonitoringModule,
    WalletsModule,
    AuditRequestsModule,
    BountyModule,
    ComplianceModule,
    RiskDashboardModule,
    ExchangeSecurityModule,
    AutomationModule,
    AuditLogModule,
    AlertsModule,
    PlaybooksModule,
  ],
  controllers: [AppController, MetricsController],
})
export class AppModule {}
