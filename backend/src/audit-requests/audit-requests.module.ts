import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { AuditLogModule } from '../audit-log/audit-log.module';
import { AuditRequestsController } from './audit-requests.controller';
import { AuditRequestsService } from './audit-requests.service';

@Module({
  imports: [AuthModule, AuditLogModule],
  controllers: [AuditRequestsController],
  providers: [AuditRequestsService],
})
export class AuditRequestsModule {}
