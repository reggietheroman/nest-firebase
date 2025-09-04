// firebase-firestore.module.ts
import { Module } from '@nestjs/common';
import { FirebaseCoreModule } from '../core/firebase-core.module';
@Module({ imports: [FirebaseCoreModule], exports: [FirebaseCoreModule] })
export class FirebaseFirestoreModule {}
