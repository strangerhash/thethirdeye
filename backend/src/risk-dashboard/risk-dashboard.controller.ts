import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AlertsService } from '../alerts/alerts.service';
import { DbService } from '../db/db.service';
import { WalletService } from '../wallets/wallet.service';

@Controller('api/risk-dashboard')
@UseGuards(JwtAuthGuard)
export class RiskDashboardController {
  constructor(
    private db: DbService,
    private wallet: WalletService,
    private alerts: AlertsService,
  ) {}

  @Get()
  async summary() {
    const totalProjects = this.db.projects.length;
    const pendingAudits = this.db.projects.filter((p) => p.status === 'pending').length;
    const completedAudits = this.db.projects.filter((p) => p.status === 'completed').length;
    const allAlerts = this.alerts.list();
    const openAlerts = allAlerts.filter((a) => a.status !== 'resolved' && a.status !== 'closed');
    const openBySeverity = { P1: 0, P2: 0, P3: 0, P4: 0 };
    openAlerts.forEach((a) => { openBySeverity[a.severity] = (openBySeverity[a.severity] ?? 0) + 1; });
    return {
      summary: {
        totalProjects,
        pendingAudits,
        completedAudits,
        tvlUsd: null as number | null,
        openAlertsP1: openBySeverity.P1,
        openAlertsP2: openBySeverity.P2,
        openAlertsP3: openBySeverity.P3,
        openAlertsP4: openBySeverity.P4,
      },
      message: 'Add monitored wallet addresses and TVL data source for full dashboard.',
    };
  }

  @Get('wallet-balances/:address')
  async walletBalances(@Param('address') address: string) {
    const balances = await this.wallet.getSafeBalances(address);
    return { address, balances };
  }

  @Get('ml-anomaly')
  async mlAnomaly() {
    return {
      tvlAnomalies: [],
      transactionPatterns: [],
      message: 'ML anomaly detection (TVL time-series and transaction pattern analysis) is stubbed. Integrate models for production.',
    };
  }
}
