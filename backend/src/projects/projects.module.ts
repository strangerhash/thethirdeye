import { Module } from '@nestjs/common';
import { AuditLogModule } from '../audit-log/audit-log.module';
import { ProjectsController } from './projects.controller';

@Module({
  imports: [AuditLogModule],
  controllers: [ProjectsController],
})
export class ProjectsModule {}
