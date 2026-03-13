import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { RequireRoles } from '../auth/roles.decorator';
import { BountyService } from './bounty.service';

@Controller('api/bounty')
export class BountyController {
  constructor(private bounty: BountyService) {}

  @Get('config')
  getConfig() {
    return this.bounty.getConfig();
  }

  @Post('config')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @RequireRoles('Security Lead', 'Organization Admin', 'Super Admin')
  updateConfig(@Body() body: { programUrl?: string; poolUsd?: number; managedTriage?: boolean; criticalMax?: number; highMax?: number }) {
    return this.bounty.updateConfig(body);
  }
}
