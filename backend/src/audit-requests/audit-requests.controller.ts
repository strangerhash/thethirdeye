import { Controller, Get, Post, Patch, Body, Param, UseGuards, BadRequestException, NotFoundException } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { RequireRoles } from '../auth/roles.decorator';
import { AuditRequestsService } from './audit-requests.service';
import { ReqUserId } from '../projects/req-user.decorator';

@Controller('api/audit-requests')
@UseGuards(JwtAuthGuard)
export class AuditRequestsController {
  constructor(private service: AuditRequestsService) {}

  @Get()
  list(@ReqUserId() userId: string) {
    return { requests: this.service.list(userId) };
  }

  @Post()
  @UseGuards(RolesGuard)
  @RequireRoles('Super Admin', 'Organization Admin', 'Security Lead', 'Security Auditor', 'Development Lead', 'Developer', 'DevOps Engineer', 'Support Staff', 'Sales Team')
  create(@ReqUserId() userId: string, @Body() body: { projectId: string; firm?: string }) {
    if (!body.projectId) throw new BadRequestException('projectId required');
    const request = this.service.create(userId, body.projectId, body.firm ?? 'other');
    return { request };
  }

  @Get(':id')
  get(@ReqUserId() userId: string, @Param('id') id: string) {
    const r = this.service.get(id, userId);
    if (!r) throw new NotFoundException('Not found');
    return { request: r };
  }

  @Patch(':id')
  patch(@ReqUserId() userId: string, @Param('id') id: string, @Body() body: { status?: string }) {
    const r = this.service.patch(id, userId, body);
    if (!r) throw new NotFoundException('Not found');
    return { request: r };
  }
}
