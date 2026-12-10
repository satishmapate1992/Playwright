// @ts-check
const { defineConfig, devices } = require('@playwright/test');

/**
 * @see https://playwright.dev/docs/test-configuration
 */
module.exports = defineConfig({
  testDir: './tests',
  /* maximum time one test can run for. */
  timeout: 40 * 1000,
  retries: 2,
  workers: 2, // to run tests in sequence, if you want to run in parallel then remove this line

  // below timeout is for assertions like toHaveTitle, toBeVisible etc
  expect: {
    timeout: 5000
  },
  reporter: 'html',
  
  use: {
    browserName: 'chromium', 
    headless: false,
    viewport: null,
    launchOptions: { args: ['--start-maximized'] },
    screenshot:'only-on-failure',
    video: 'retain-on-failure',
    trace:'on',   
  },
  
});
