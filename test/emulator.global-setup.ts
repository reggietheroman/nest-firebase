import { spawn } from 'child_process';

let proc: any;

export default async () => {
  proc = spawn('npx', ['firebase-tools', 'emulators:start', '--only', 'auth,firestore,storage', '--project', 'demo-project', '--import', 'test/.seed', '--export-on-exit'],
    { stdio: 'ignore', detached: true }
  );
  (global as any).__FB_PROC__ = proc;
  // give emulators time to boot
  await new Promise(res => setTimeout(res, 4000));
};
