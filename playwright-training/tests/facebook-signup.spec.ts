import { expect, test } from '@playwright/test';
import { FacebookSignUpData, FacebookSignUpPage } from './pages/facebook-signup-page';

const testEmail = process.env.FB_SIGNUP_EMAIL || `test.user.${Date.now()}@example.com`;
const testPassword = process.env.FB_SIGNUP_PASSWORD || 'Test@12345';

const signUpData: FacebookSignUpData = {
  firstName: 'Playwright',
  lastName: 'Test',
  email: testEmail,
  password: testPassword,
  birthDay: '1',
  birthMonth: '1',
  birthYear: '1990',
  genderValue: '2',
};

test('facebook create new user flow', async ({ page }) => {
  const facebook = new FacebookSignUpPage(page);

  await facebook.open();
  await facebook.goToSignUpForm();
  await facebook.fillSignUpForm(signUpData);
  await facebook.submit();

  await expect(page).toHaveURL(/facebook\.com|m\.facebook\.com/, { timeout: 30000 });
});
