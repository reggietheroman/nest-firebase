import type { Config } from 'jest';
const config: Config = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  testMatch: ['**/__tests__/**/*.e2e-spec.ts'],
  moduleFileExtensions: ['ts', 'js'],
  setupFilesAfterEnv: ['<rootDir>/test/emulator.setup.ts'],
  globalSetup: '<rootDir>/test/emulator.global-setup.ts',
  globalTeardown: '<rootDir>/test/emulator.global-teardown.ts',
  testTimeout: 30000
};
export default config;
