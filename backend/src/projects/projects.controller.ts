import { Controller, Get, Post, Body, Param, UseGuards, BadRequestException, NotFoundException } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AuditLogService } from '../audit-log/audit-log.service';
import { DbService } from '../db/db.service';
import { ReqUserId } from './req-user.decorator';

@Controller('api/projects')
@UseGuards(JwtAuthGuard)
export class ProjectsController {
  constructor(private db: DbService, private auditLog: AuditLogService) {}

  @Get()
  list(@ReqUserId() userId: string) {
    const projects = this.db.projects.filter((p) => p.userId === userId);
    return { projects };
  }

  @Post()
  create(@ReqUserId() userId: string, @Body() body: { name: string; sourceCode?: string }) {
    if (!body.name) throw new BadRequestException('Project name required');
    const project = {
      id: uuidv4(),
      userId,
      name: body.name,
      sourceCode: body.sourceCode || '',
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    this.db.projects.push(project);
    this.auditLog.log('project.create', userId, undefined, { projectId: project.id, name: project.name });
    return { project };
  }

  @Get(':id')
  get(@ReqUserId() userId: string, @Param('id') id: string) {
    const project = this.db.projects.find((p) => p.id === id && p.userId === userId);
    if (!project) throw new NotFoundException('Project not found');
    return { project };
  }
}
