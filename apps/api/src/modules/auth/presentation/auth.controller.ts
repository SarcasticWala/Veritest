import { Body, Controller, Post, Req, Res } from '@nestjs/common';
import type { Request, Response } from 'express';
import { AuthService } from '../application/services/auth.service';
import { loginDtoSchema } from './auth.dto';

const REFRESH_COOKIE_NAME = process.env.REFRESH_COOKIE_NAME ?? 'veritest_rt';

function setRefreshCookie(res: Response, token: string): void {
  res.cookie(REFRESH_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/api/v1/auth/refresh',
  });
}

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login(@Body() body: unknown, @Res({ passthrough: true }) res: Response): Promise<{ accessToken: string }> {
    const { email } = loginDtoSchema.parse(body);
    // TODO: verify credentials against a real identity provider — this scaffold trusts the email as a user id.
    const tokens = await this.authService.issueTokens(email);
    setRefreshCookie(res, tokens.refreshToken);
    return { accessToken: tokens.accessToken };
  }

  // CSRF protection belongs on this route specifically — it is the one authenticated action driven by
  // a cookie rather than a bearer header (TRD Section 6/12 correction). Wire the csrf-csrf middleware
  // from apps/api/src/common/middleware before this leaves local development.
  @Post('refresh')
  async refresh(@Req() req: Request, @Res({ passthrough: true }) res: Response): Promise<{ accessToken: string }> {
    const refreshToken = (req.cookies?.[REFRESH_COOKIE_NAME] as string) ?? '';
    const tokens = await this.authService.rotateRefreshToken(refreshToken);
    setRefreshCookie(res, tokens.refreshToken);
    return { accessToken: tokens.accessToken };
  }

  @Post('logout')
  async logout(@Res({ passthrough: true }) res: Response): Promise<{ ok: true }> {
    res.clearCookie(REFRESH_COOKIE_NAME, { path: '/api/v1/auth/refresh' });
    return { ok: true };
  }
}
