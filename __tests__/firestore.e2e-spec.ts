import { Test } from '@nestjs/testing';
import { FirebaseCoreModule } from '../src/core/firebase-core.module';
import { FIREBASE_FIRESTORE } from '../src/core/firebase.tokens';
import type { firestore } from 'firebase-admin';

describe('Firestore (emulator)', () => {
  it('writes and reads a doc', async () => {
    const mod = await Test.createTestingModule({
      imports: [
        FirebaseCoreModule.register({
          projectId: process.env.FB_PROJECT_ID!,
          clientEmail: process.env.FB_CLIENT_EMAIL!,
          privateKey: process.env.FB_PRIVATE_KEY!,
          emulators: { auth: 'localhost:9099', firestore: 'localhost:8080', storage: 'localhost:9199' }
        })
      ]
    }).compile();

    const db = mod.get<firestore.Firestore>(FIREBASE_FIRESTORE);
    await db.collection('members').doc('x').set({ name: 'Alice' });
    const snap = await db.collection('members').doc('x').get();
    expect(snap.data()).toEqual({ name: 'Alice' });
  });
});
