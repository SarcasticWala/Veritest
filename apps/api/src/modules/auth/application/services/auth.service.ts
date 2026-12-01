import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

export interface TokenPair {
  accessToken: string;
  refreshToken: string;
}

/**
 * TRD-corrected design: the refresh token is issued as an httpOnly cookie (see auth.controller),
 * which is exactly the case where CSRF protection is required (TRD Section 6/12 correction) —
 * the access token stays a normal Bearer header value and needs no CSRF guard.
 *
 * NOTE: this scaffold has no real user store yet (TRD's "users" module is a stub — identity is
 * meant to come from a trusted identity provider, TRD Section 6). issueTokens() trusts whatever
 * userId it's given; wire real credential verification before this leaves local development.
 */
@Injectable()
export class AuthService {
  constructor(private readonly jwt: JwtService) {}

  async issueTokens(userId: string): Promise<TokenPair> {
    const accessToken = await this.jwt.signAsync(
      { sub: userId, type: 'access' },
      { secret: process.env.JWT_SECRET, expiresIn: process.env.JWT_ACCESS_TTL ?? '15m' },
    );
    const refreshToken = await this.jwt.signAsync(
      { sub: userId, type: 'refresh' },
      { secret: process.env.JWT_REFRESH_SECRET, expiresIn: process.env.JWT_REFRESH_TTL ?? '30d' },
    );
    return { accessToken, refreshToken };
  }

  async rotateRefreshToken(refreshToken: string): Promise<TokenPair> {
    try {
      const payload = await this.jwt.verifyAsync<{ sub: string; type: string }>(refreshToken, {
        secret: process.env.JWT_REFRESH_SECRET,
      });
      if (payload.type !== 'refresh') throw new Error('not a refresh token');
      // TODO: check a token-reuse/denylist store before reissuing (refresh-token rotation + reuse
      // detection, per the earlier architecture review) — not implemented in this scaffold.
      return this.issueTokens(payload.sub);
    } catch {
      throw new UnauthorizedException('Invalid or expired refresh token');
    }
  }
}
