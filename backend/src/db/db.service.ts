import { Injectable } from '@nestjs/common';

export const ROLES = [
  'Super Admin', 'Organization Admin', 'Security Lead', 'Security Auditor', 'Security Analyst',
  'Compliance Lead', 'Compliance Officer', 'Development Lead', 'Developer', 'DevOps Engineer',
  'Executive', 'Viewer', 'Support Staff', 'Sales Team', 'Marketing Team',
] as const;
export type UserRole = (typeof ROLES)[number];

export interface User {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
  role: UserRole;
  organizationId?: string;
  createdAt: string;
}

export interface Project {
  id: string;
  userId: string;
  name: string;
  sourceCode: string;
  status: string;
  createdAt: string;
}

@Injectable()
export class DbService {
  readonly users: User[] = [];
  readonly projects: Project[] = [];
}
