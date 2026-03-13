import { SetMetadata } from '@nestjs/common';
import type { UserRole } from '../db/db.service';
import { ROLES_KEY } from './roles.guard';

export const RequireRoles = (...roles: UserRole[]) => SetMetadata(ROLES_KEY, roles);
