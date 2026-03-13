import { Controller, Get, Put, Body, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { RequireRoles } from '../auth/roles.decorator';
import { ComplianceService } from './compliance.service';

@Controller('api/compliance')
export class ComplianceController {
  constructor(private compliance: ComplianceService) {}

  @Get('scope')
  getScope() {
    return this.compliance.getScope();
  }

  @Put('scope')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @RequireRoles('Compliance Lead', 'Organization Admin', 'Super Admin')
  putScope(@Body() body: { soc2InScope?: string[]; soc2OutOfScope?: string[]; policies?: { name: string; url?: string; updatedAt?: string }[] }) {
    return this.compliance.putScope(body);
  }
}
