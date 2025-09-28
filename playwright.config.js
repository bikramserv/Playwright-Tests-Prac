// playwright.config.js
require('dotenv').config();
const { defineConfig, devices } = require('@playwright/test');

/** @type {import('@playwright/test').PlaywrightTestConfig} */
const config = defineConfig({
  testDir: './tests',
  timeout: 30000,
retries: 0,
reporter: [['list'], ['html', { open: 'never' }]],

  use: {
    browserName: 'chromium',
    headless: false,               // change to true for CI
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    baseURL: process.env.BASE_URL || 'https://www.marktplaats.nl/',

    // Credentials (optional, can be used in tests)
    //username: process.env.MP_USERNAME || 'defaultUser',
    //password: process.env.MP_PASSWORD || 'defaultPass'
  },

  projects: [

    //setup for different browsers
{
  name: 'setup',
  testMatch: /.*\.setup\.js/,
  outputDir: 'test-results/setup',
//  use: { storageState: 'auth/user.json' },
use: { user: 'testamssony@gmail.com', password: 'Markplace@2290' },
},

    {
      name: 'Chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'Firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'WebKit',
      use: { ...devices['Desktop Safari'] },
    },
  ],

  // UI mode for playwright test --ui
  outputDir: 'test-results',
});

module.exports = config;
module.exports = config;
// module.exports = { username, password };module.exports = config;
// module.exports = { username, password };