// @ts-check
const { defineConfig, devices } = require('@playwright/test');

/**
 * @see https://playwright.dev/docs/test-configuration
 */
module.exports = defineConfig({
  testDir: './tests',
  /* maximum time one test can run for. */
  timeout: 40 * 1000,
  retries: 1,

  // below timeout is for assertions like toHaveTitle, toBeVisible etc
  expect: {
    timeout: 5000
  },
  reporter: 'html',
  use: {
    video: 'retain-on-failure',
  },

  projects: [
    {
      name: 'chrome',
      use: {
        browserName: 'chromium',
        headless: false,
        ignoreHTTPSErrors: true,  // to ignore the SSL certificate errors
        permissions: ['geolocation'], // to allow popup for geolocation permission
        viewport: null,  // to maximize the browser window at what size.
      // viewport: { width: 720, height: 720 }, // Set a specific viewport size
        launchOptions: { args: ['--start-maximized'] },
        screenshot: 'only-on-failure',
        trace: 'on',
      },
    },

    {
      name: 'firefox',
      use: {
        browserName: 'firefox',
        headless: false,
       // viewport: null,
        launchOptions: { args: ['--start-maximized'] },
        screenshot: 'only-on-failure',
        trace: 'on',
        ...devices['iPhone 13 Pro Max'], // it will open in mobile view of iPhone 13 Pro Max
      },
    },

    {
      name: 'webkit',
      use: {
        browserName: 'webkit',
        headless: true,
        viewport: null,
        launchOptions: { args: ['--start-maximized'] },
        screenshot: 'only-on-failure',
        trace: 'on',
      },
    },

  ],
});
