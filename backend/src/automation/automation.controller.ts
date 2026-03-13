import { Controller, Get, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { RequireRoles } from '../auth/roles.decorator';
import { AutomationService } from './automation.service';

@Controller('api/automation')
export class AutomationController {
  constructor(private automation: AutomationService) {}

  @Get('control-validation')
  getControlValidation() {
    return this.automation.getControlValidation();
  }

  @Post('control-validation')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @RequireRoles('Compliance Lead', 'DevOps Engineer', 'Organization Admin', 'Super Admin')
  runControlValidation() {
    return this.automation.runControlValidation();
  }
}
