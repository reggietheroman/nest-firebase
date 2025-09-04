// firebase.types.ts
export interface FirebaseAdminOptions {
  projectId: string;
  clientEmail: string;
  privateKey: string;      // supports \n -> real newlines fix
  storageBucket?: string;
  databaseURL?: string;
  appName?: string;        // support multi-app
  emulators?: {
    auth?: string;        // "localhost:9099"
    firestore?: string;   // "localhost:8080"
    storage?: string;     // "localhost:9199"
  };
}
