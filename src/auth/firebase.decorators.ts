// firebase.decorators.ts
import { createParamDecorator, ExecutionContext } from '@nestjs/common';
export const FirebaseUser = createParamDecorator((_, ctx: ExecutionContext) => {
  const req = ctx.switchToHttp().getRequest();
  return req.user as { uid: string; email?: string; claims?: any } | undefined;
});
export const FirebaseClaims = createParamDecorator((_, ctx: ExecutionContext) => {
  const req = ctx.switchToHttp().getRequest();
  return req.user?.claims;
});
