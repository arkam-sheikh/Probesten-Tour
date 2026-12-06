import { defineConfig } from '@playwright/test'
export default defineConfig({
  testDir: './tests/browser',
  workers: 2,
  use: {
    baseURL: 'http://127.0.0.1:5197',
    channel: process.env.PLAYWRIGHT_CHROMIUM_CHANNEL || undefined,
    reducedMotion: 'reduce',
  },
  webServer: {
    command: 'npm run preview -- --port 5197 --host 127.0.0.1 --strictPort',
    url: 'http://127.0.0.1:5197',
    reuseExistingServer: true,
  },
})
