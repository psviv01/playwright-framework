const { defineConfig } = require('@playwright/test');
const env = process.env.ENV || 'dev';
const config = require(`./config/${env}.json`);

// Function to generate random available port
function getRandomPort() {
  return Math.floor(Math.random() * (65535 - 3000 + 1)) + 3000;
}

const PORT = process.env.PORT || getRandomPort();

module.exports = defineConfig({
  timeout: 30000,
  testDir: './tests',

  use: {
    baseURL: config.baseURL || `http://localhost:${PORT}`,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
    headless: false
  },

  reporter: [
    ['list'],
    ['allure-playwright', { outputFolder: 'allure-results' }],
    ['junit', { outputFile: 'test-results/junit.xml' }],
    ['html', { open: 'never', outputFolder: 'playwright-report' }]
  ],

  retries: 1,
  workers: 2,

  // webServer: {
  //   command: 'npm run start',
  //   url: `http://localhost:${PORT}`,
  //   reuseExistingServer: !process.env.CI,
  //   timeout: 120000
  // }
});