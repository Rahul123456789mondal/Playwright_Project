import { test, expect } from '@playwright/test';
import { config } from '../utils/ConfigReader';

test('open OrangeHRM login URL', async ({ page }, testInfo) => {

  await page.goto(config.baseUrl, { waitUntil: 'networkidle' });

  await expect(page).toHaveTitle(/OrangeHRM/);

  await page.screenshot({
    path: `screenshots/orangehrm-login-${testInfo.project.name}.png`,
    fullPage: true,
  });

});
