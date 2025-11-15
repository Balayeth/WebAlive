/** @type {import('@playwright/test').PlaywrightTestConfig} */
const config = {
  use: {
    headless: false,                  // Run with browser visible
    screenshot: 'only-on-failure',
    video: 'retain-on-failure'
  },
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' } },
    { name: 'firefox', use: { browserName: 'firefox' } },
    { name: 'webkit', use: { browserName: 'webkit' } }
  ]
};

module.exports = config;