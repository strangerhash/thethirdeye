import { Controller, Get, Header } from '@nestjs/common';
import { DbService } from '../db/db.service';

@Controller()
export class MetricsController {
  constructor(private db: DbService) {}

  @Get('metrics')
  @Header('Content-Type', 'text/plain; version=0.0.4')
  metrics() {
    const lines = [
      '# HELP thethirdeye_projects_total Total projects',
      '# TYPE thethirdeye_projects_total gauge',
      `thethirdeye_projects_total ${this.db.projects.length}`,
      '# HELP thethirdeye_users_total Total users',
      '# TYPE thethirdeye_users_total gauge',
      `thethirdeye_users_total ${this.db.users.length}`,
      '# HELP thethirdeye_audits_pending Projects in pending status',
      '# TYPE thethirdeye_audits_pending gauge',
      `thethirdeye_audits_pending ${this.db.projects.filter((p) => p.status === 'pending').length}`,
    ];
    return lines.join('\n');
  }
}
