// firebase-auth.module.ts
import { Module } from '@nestjs/common';
import { FirebaseCoreModule } from '../core/firebase-core.module';
import { FirebaseAuthGuard } from './firebase-auth.guard';

@Module({
  imports: [FirebaseCoreModule],
  providers: [FirebaseAuthGuard],
  exports: [FirebaseAuthGuard],
})
export class FirebaseAuthModule {}
