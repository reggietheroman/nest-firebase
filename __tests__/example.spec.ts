import { Test } from '@nestjs/testing';
import { Provider } from '@nestjs/common';
import { FIREBASE_FIRESTORE } from '../src/core/firebase.tokens';

class Example {
  constructor(private readonly db: any) {}
  async list() {
    const snap = await this.db.collection('members').limit(1).get();
    return snap.docs.map((d: any) => ({ id: d.id, ...d.data() }));
  }
}

it('lists members using mocked Firestore', async () => {
  const mockDb = {
    collection: () => ({ limit: () => ({ get: async () => ({ docs: [{ id: '1', data: () => ({ name: 'A' }) }] }) }) })
  };
  const providers: Provider[] = [
    { provide: FIREBASE_FIRESTORE, useValue: mockDb },
    { provide: Example, useFactory: (db: any) => new Example(db), inject: [FIREBASE_FIRESTORE] }
  ];
  const mod = await Test.createTestingModule({ providers }).compile();
  const svc = mod.get(Example);
  expect(await svc.list()).toEqual([{ id: '1', name: 'A' }]);
});
