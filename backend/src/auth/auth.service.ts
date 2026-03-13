import { Injectable, ConflictException, BadRequestException, UnauthorizedException, Optional } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';
import { DbService, ROLES } from '../db/db.service';
import type { UserRole } from '../db/db.service';
import { AuditLogService } from '../audit-log/audit-log.service';

@Injectable()
export class AuthService {
  constructor(
    private db: DbService,
    private jwt: JwtService,
    @Optional() private auditLog?: AuditLogService,
  ) {}

  async register(email: string, password: string, name?: string, role?: string) {
    if (!email || !password) throw new BadRequestException('Email and password required');
    const existing = this.db.users.find((u) => u.email === email);
    if (existing) throw new ConflictException('Email already registered');
    const userRole: UserRole = role && ROLES.includes(role as UserRole) ? (role as UserRole) : 'Developer';
    const hashed = await bcrypt.hash(password, 10);
    const user = {
      id: uuidv4(),
      email,
      name: name || email,
      passwordHash: hashed,
      role: userRole,
      organizationId: undefined as string | undefined,
      createdAt: new Date().toISOString(),
    };
    this.db.users.push(user);
    this.auditLog?.log('auth.register', user.id, user.email, { role: user.role });
    const token = this.jwt.sign({ sub: user.id, email: user.email });
    return { user: { id: user.id, email: user.email, name: user.name, role: user.role }, token };
  }

  async login(email: string, password: string) {
    if (!email || !password) throw new BadRequestException('Email and password required');
    const user = this.db.users.find((u) => u.email === email);
    if (!user) throw new UnauthorizedException('Invalid credentials');
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) throw new UnauthorizedException('Invalid credentials');
    this.auditLog?.log('auth.login', user.id, user.email, {});
    const token = this.jwt.sign({ sub: user.id, email: user.email });
    const role = (user as { role?: UserRole }).role ?? 'Developer';
    return { user: { id: user.id, email: user.email, name: user.name, role }, token };
  }

  getRoles() {
    return { roles: [...ROLES] };
  }
}
