const { defineConfig } = require('@playwright/test');
const env = process.env.ENV || 'dev';
const config = require(`./config/${env}.json`);

module.exports = defineConfig({
  timeout: 30000,

  use: {
    baseURL: config.baseURL,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
    headless: false
  },

  reporter: [
    ['list'],
    ['allure-playwright']
  ],

  retries: 1,
  workers: 2
});