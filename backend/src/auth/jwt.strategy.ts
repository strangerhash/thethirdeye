import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { Request } from 'express';
import { DbService } from '../db/db.service';

const secret = process.env.JWT_SECRET || 'thethirdeye-dev-secret-change-in-production';

function extractFromCookieOrBearer(req: Request): string | null {
  const auth = req?.headers?.authorization;
  if (auth?.startsWith('Bearer ')) return auth.slice(7);
  return (req?.cookies as { token?: string })?.token ?? null;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
  constructor(private db: DbService) {
    super({
      jwtFromRequest: extractFromCookieOrBearer,
      ignoreExpiration: false,
      secretOrKey: secret,
    });
  }

  async validate(payload: { sub: string }) {
    const user = this.db.users.find((u) => u.id === payload.sub);
    if (!user) throw new UnauthorizedException('User not found');
    return { userId: user.id, email: user.email, role: user.role };
  }
}
