import { defineConfig } from '@playwright/test'

// CHROME_PATH lets you point at an installed Chrome instead of running `npx playwright install chromium`.
const executablePath = process.env.CHROME_PATH
const port = 4173
// BROWSERS=all also runs Firefox and WebKit. They need `npx playwright install firefox webkit` first.
const all = process.env.BROWSERS === 'all'

export default defineConfig({
  testDir: './tests',
  timeout: 120_000,
  fullyParallel: true,
  workers: 2,
  reporter: [['list']],
  use: { baseURL: `http://127.0.0.1:${port}` },
  projects: [
    { name: 'chromium', use: { browserName: 'chromium', launchOptions: executablePath ? { executablePath, args: ['--no-sandbox'] } : {} } },
    ...(all ? [{ name: 'firefox', use: { browserName: 'firefox' as const } }, { name: 'webkit', use: { browserName: 'webkit' as const } }] : []),
  ],
  webServer: {
    command: `npm run build && npx vite preview --port ${port} --host 127.0.0.1`,
    url: `http://127.0.0.1:${port}`,
    reuseExistingServer: true,
    timeout: 240_000,
  },
})
