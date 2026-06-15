import { Injectable, UnauthorizedException } from '@nestjs/common';
import * as crypto from 'node:crypto';

const TOKEN_TTL_MS = 7 * 24 * 60 * 60 * 1000;

@Injectable()
export class AuthService {
  login(password: string): { access_token: string } {
    const expected = process.env['ADMIN_PASSWORD'] ?? 'dolcegel-dev';
    if (password !== expected) {
      throw new UnauthorizedException('Credenziali non valide');
    }
    const secret = this.getSecret();
    const exp = Date.now() + TOKEN_TTL_MS;
    const payload = Buffer.from(
      JSON.stringify({ sub: 'dolcegel-admin', role: 'admin', exp }),
    ).toString('base64url');
    const sig = crypto
      .createHmac('sha256', secret)
      .update(payload)
      .digest('base64url');
    return { access_token: `${payload}.${sig}` };
  }

  verifyToken(token: string): boolean {
    const parts = token.split('.');
    if (parts.length !== 2 || !parts[0] || !parts[1]) {
      return false;
    }
    const [payload, sig] = parts;
    const secret = this.getSecret();
    const expected = crypto
      .createHmac('sha256', secret)
      .update(payload)
      .digest('base64url');
    if (expected !== sig) {
      return false;
    }
    try {
      const data = JSON.parse(
        Buffer.from(payload, 'base64url').toString('utf8'),
      ) as { exp?: number };
      if (typeof data.exp !== 'number' || data.exp < Date.now()) {
        return false;
      }
      return true;
    } catch {
      return false;
    }
  }

  private getSecret(): string {
    return (
      process.env['AUTH_JWT_SECRET'] ??
      'dev-only-change-AUTH_JWT_SECRET-in-production'
    );
  }
}
