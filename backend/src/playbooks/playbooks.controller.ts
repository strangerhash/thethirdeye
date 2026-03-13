import { Controller, Get, Param, UseGuards, NotFoundException } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { RequireRoles } from '../auth/roles.decorator';
import { PlaybooksService } from './playbooks.service';

@Controller('api/playbooks')
@UseGuards(JwtAuthGuard, RolesGuard)
@RequireRoles(
  'Super Admin', 'Organization Admin', 'Security Lead', 'Security Analyst',
  'Compliance Lead', 'DevOps Engineer', 'Development Lead',
)
export class PlaybooksController {
  constructor(private playbooks: PlaybooksService) {}

  @Get()
  list() {
    return { playbooks: this.playbooks.list() };
  }

  @Get(':id')
  get(@Param('id') id: string) {
    const playbook = this.playbooks.get(id);
    if (!playbook) throw new NotFoundException('Playbook not found');
    return { playbook };
  }
}
