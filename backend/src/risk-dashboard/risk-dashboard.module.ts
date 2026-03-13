import { Module } from '@nestjs/common';
import { AlertsModule } from '../alerts/alerts.module';
import { RiskDashboardController } from './risk-dashboard.controller';
import { WalletsModule } from '../wallets/wallets.module';

@Module({
  imports: [WalletsModule, AlertsModule],
  controllers: [RiskDashboardController],
})
export class RiskDashboardModule {}
