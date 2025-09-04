// firebase-auth.guard.ts
import { CanActivate, ExecutionContext, Injectable, UnauthorizedException, Inject, Optional } from '@nestjs/common';
import { FIREBASE_AUTH } from '../core/firebase.tokens';
import type { auth } from 'firebase-admin';

@Injectable()
export class FirebaseAuthGuard implements CanActivate {
  constructor(
    @Inject(FIREBASE_AUTH) private readonly auth: auth.Auth,
    @Optional() private readonly options?: { checkRevoked?: boolean }
  ) {}

  async canActivate(ctx: ExecutionContext): Promise<boolean> {
    const req = ctx.switchToHttp().getRequest();
    const header = req.headers['authorization'] ?? '';
    const token = Array.isArray(header) ? header[0] : header;
    const idToken = token.startsWith('Bearer ') ? token.slice(7) : undefined;
    if (!idToken) throw new UnauthorizedException('Missing Bearer token');

    try {
      const decoded = await this.auth.verifyIdToken(idToken, this.options?.checkRevoked ?? false);
      req.user = { uid: decoded.uid, email: decoded.email, claims: decoded };
      return true;
    } catch (e) {
      throw new UnauthorizedException('Invalid Firebase ID token');
    }
  }
}
