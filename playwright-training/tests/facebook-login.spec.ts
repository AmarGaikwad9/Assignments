import { test, expect } from '@playwright/test';

const FACEBOOK_URL = 'https://www.facebook.com/';

// NOTE: Do not commit real credentials into source control.
// Use environment variables or a secret store in real projects.
const EMAIL = process.env.FB_EMAIL || 'YOUR_EMAIL_OR_USERNAME';
const PASSWORD = process.env.FB_PASSWORD || 'YOUR_PASSWORD';

test('facebook login', async ({ page }) => {
  await page.goto(FACEBOOK_URL);

  await page.fill('#email', EMAIL);
  await page.fill('#pass', PASSWORD);
  await page.click('button[name="login"]');

  // Validate that login succeeded by checking a post-login element.
  await expect(page).toHaveURL(/facebook\.com/);
  await expect(page.locator('a[aria-label="Home"]')).toBeVisible();
});
