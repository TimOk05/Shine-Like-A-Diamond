import { defineConfig } from '@playwright/test';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
export default defineConfig({
  testDir: './tests',
  outputDir: join(tmpdir(), 'shine-like-a-diamond-qa', 'results'),
  fullyParallel: false,
  workers: 1,
  reporter: 'list',
  use: { baseURL: 'http://127.0.0.1:4187/Shine-Like-A-Diamond/', channel: 'chrome', reducedMotion: 'reduce' },
  webServer: { command: 'npm run dev', url: 'http://127.0.0.1:4187/Shine-Like-A-Diamond/', reuseExistingServer: false, timeout: 20000 }
});
