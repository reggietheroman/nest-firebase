export default async () => {
  const proc: any = (global as any).__FB_PROC__;
  if (proc && proc.pid) process.kill(-proc.pid);
};
