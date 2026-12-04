import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  use: { baseURL: 'http://127.0.0.1:4173/portfolio/' },
  webServer: {
    command: 'npm run build && npm run preview -- --port 4173 --strictPort --base=/portfolio/',
    url: 'http://127.0.0.1:4173/portfolio/',
    reuseExistingServer: !process.env.CI,
  },
});
