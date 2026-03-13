import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { RequireRoles } from '../auth/roles.decorator';
import { AuditLogService } from './audit-log.service';

@Controller('api/audit-log')
@UseGuards(JwtAuthGuard, RolesGuard)
@RequireRoles('Super Admin', 'Organization Admin')
export class AuditLogController {
  constructor(private auditLog: AuditLogService) {}

  @Get()
  list(@Query('limit') limit?: string) {
    const n = limit ? Math.min(parseInt(limit, 10) || 100, 500) : 100;
    return { entries: this.auditLog.list(n) };
  }
}
