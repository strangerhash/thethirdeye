import { Controller, Get, Post, Patch, Body, Param, Query, UseGuards, NotFoundException } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { RequireRoles } from '../auth/roles.decorator';
import { AlertsService, type AlertSeverity, type AlertStatus, type AlertSource } from './alerts.service';

@Controller('api/alerts')
export class AlertsController {
  constructor(private alerts: AlertsService) {}

  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @RequireRoles(
    'Super Admin', 'Organization Admin', 'Security Lead', 'Security Analyst',
    'Compliance Lead', 'DevOps Engineer',
  )
  list(
    @Query('severity') severity?: AlertSeverity,
    @Query('status') status?: AlertStatus,
    @Query('source') source?: AlertSource,
  ) {
    const filters = [severity, status, source].some(Boolean) ? { severity, status, source } : undefined;
    return { alerts: this.alerts.list(filters) };
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @RequireRoles('Super Admin', 'Organization Admin', 'Security Lead', 'Security Analyst')
  create(
    @Body()
    body: {
      severity: AlertSeverity;
      title: string;
      description?: string;
      source?: AlertSource;
      projectId?: string;
      playbookId?: string;
      metadata?: Record<string, unknown>;
    },
  ) {
    const alert = this.alerts.create({
      severity: body.severity,
      source: body.source || 'manual',
      title: body.title,
      description: body.description,
      projectId: body.projectId,
      playbookId: body.playbookId,
      metadata: body.metadata,
    });
    return { alert };
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @RequireRoles(
    'Super Admin', 'Organization Admin', 'Security Lead', 'Security Analyst',
    'Compliance Lead', 'DevOps Engineer',
  )
  get(@Param('id') id: string) {
    const alert = this.alerts.get(id);
    if (!alert) throw new NotFoundException('Alert not found');
    return { alert };
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @RequireRoles('Super Admin', 'Organization Admin', 'Security Lead', 'Security Analyst')
  patch(@Param('id') id: string, @Body() body: { status?: AlertStatus }) {
    const alert = this.alerts.patch(id, body);
    if (!alert) throw new NotFoundException('Alert not found');
    return { alert };
  }
}
