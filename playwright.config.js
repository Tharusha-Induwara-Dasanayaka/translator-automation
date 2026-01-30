const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  retries: 1, // Retry failed tests once
  timeout: 60000, // Global timeout
  use: {
    headless: true,
    viewport: { width: 1280, height: 720 },
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  reporter: [['html', { outputFolder: 'playwright-report' }]],
});