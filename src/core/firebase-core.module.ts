import { Module, Global } from '@nestjs/common';
import { ConfigurableModuleBuilder } from '@nestjs/common';
import { FIREBASE_APP, FIREBASE_AUTH, FIREBASE_FIRESTORE, FIREBASE_STORAGE, FIREBASE_BUCKET } from './firebase.tokens';
import { FirebaseAdminOptions } from './firebase.types';
import * as admin from 'firebase-admin';

const { ConfigurableModuleClass, MODULE_OPTIONS_TOKEN } =
  new ConfigurableModuleBuilder<FirebaseAdminOptions>()
    .setFactoryMethodName('register')
    .build();

@Global()
@Module({
  providers: [
    {
      provide: FIREBASE_APP,
      useFactory: (opts: FirebaseAdminOptions) => {
        const creds = {
          projectId: opts.projectId,
          clientEmail: opts.clientEmail,
          privateKey: opts.privateKey.replace(/\\n/g, '\n'),
        };

        // Init (idempotent by name)
        const app = admin.apps.find(a => a.name === (opts.appName ?? '[DEFAULT]'))
          ?? admin.initializeApp(
               {
                 credential: admin.credential.cert(creds as any),
                 storageBucket: opts.storageBucket,
                 databaseURL: opts.databaseURL,
               },
               opts.appName, // undefined => default app
             );

        // Emulators (optional)
        if (opts.emulators?.auth) process.env.FIREBASE_AUTH_EMULATOR_HOST = opts.emulators.auth;
        if (opts.emulators?.firestore) process.env.FIRESTORE_EMULATOR_HOST = opts.emulators.firestore;
        if (opts.emulators?.storage) process.env.FIREBASE_STORAGE_EMULATOR_HOST = opts.emulators.storage;

        return app;
      },
      inject: [MODULE_OPTIONS_TOKEN],
    },
    {
      provide: FIREBASE_AUTH,
      useFactory: (app: admin.app.App) => app.auth(),
      inject: [FIREBASE_APP],
    },
    {
      provide: FIREBASE_FIRESTORE,
      useFactory: (app: admin.app.App) => app.firestore(),
      inject: [FIREBASE_APP],
    },
    {
      provide: FIREBASE_STORAGE,
      useFactory: (app: admin.app.App) => app.storage(),
      inject: [FIREBASE_APP],
    },
    {
      provide: FIREBASE_BUCKET,
      useFactory: (storage: admin.storage.Storage, opts: FirebaseAdminOptions) =>
        opts.storageBucket ? storage.bucket(opts.storageBucket) : undefined,
      inject: [FIREBASE_STORAGE, MODULE_OPTIONS_TOKEN],
    },
  ],
  exports: [FIREBASE_APP, FIREBASE_AUTH, FIREBASE_FIRESTORE, FIREBASE_STORAGE, FIREBASE_BUCKET],
})
export class FirebaseCoreModule extends ConfigurableModuleClass {}
