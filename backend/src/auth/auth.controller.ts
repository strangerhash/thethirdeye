import { Controller, Post, Get, Body, Req, Res, UnauthorizedException } from '@nestjs/common';
import { Request, Response } from 'express';
import { JwtService } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './jwt-auth.guard';
import { DbService } from '../db/db.service';
import type { UserRole } from '../db/db.service';

const secret = process.env.JWT_SECRET || 'thethirdeye-dev-secret-change-in-production';

@Controller('api/auth')
export class AuthController {
  constructor(
    private auth: AuthService,
    private jwt: JwtService,
    private db: DbService,
  ) {}

  @Post('register')
  async register(
    @Body() body: { email: string; password: string; name?: string; role?: string },
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.auth.register(body.email, body.password, body.name, body.role);
    res.cookie('token', result.token, { httpOnly: true, maxAge: 7 * 24 * 60 * 60 * 1000, sameSite: 'lax' });
    return result;
  }

  @Get('me')
  async me(@Req() req: Request) {
    const token = (req.cookies as { token?: string })?.token ?? req.headers.authorization?.replace('Bearer ', '');
    if (!token) throw new UnauthorizedException('Not authenticated');
    try {
      const decoded = this.jwt.verify(token, { secret }) as { sub: string };
      const user = this.db.users.find((u) => u.id === decoded.sub);
      if (!user) throw new UnauthorizedException('User not found');
      return { user: { id: user.id, email: user.email, name: user.name, role: (user as { role?: UserRole }).role ?? 'Developer' } };
    } catch (e) {
      if (e instanceof UnauthorizedException) throw e;
      throw new UnauthorizedException('Invalid token');
    }
  }

  @Post('login')
  async login(
    @Body() body: { email: string; password: string },
    @Res({ passthrough: true }) res: Response,
  ) {
    const result = await this.auth.login(body.email, body.password);
    res.cookie('token', result.token, { httpOnly: true, maxAge: 7 * 24 * 60 * 60 * 1000, sameSite: 'lax' });
    return result;
  }

  @Post('logout')
  logout(@Res({ passthrough: true }) res: Response) {
    res.clearCookie('token');
    return { ok: true };
  }

  @Get('roles')
  roles() {
    return this.auth.getRoles();
  }
}
