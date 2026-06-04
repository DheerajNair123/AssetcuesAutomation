import { test as setup } from '@playwright/test';
import dotenv from 'dotenv';
import { CommonPage } from '../pages/CommonPage';

dotenv.config();

setup('authenticate', async ({ page }) => {
const commonPage = new CommonPage(page);
  await page.goto(
    'https://qasuccess.tracknmanage.com/sign-in?redirectURL=%2F'
  );

  await page
    .getByRole('textbox', { name: 'Enter Email' })
    .fill(process.env.APP_USERNAME!);

  await page
    .getByRole('textbox', { name: 'Enter Password' })
    .fill(process.env.APP_PASSWORD!);

  await page
    .getByRole('button', {
      name: 'Log in',
      exact: true
    })
    .click();

    await commonPage.handleContinuePopup();

    //  try {
//   await page
//     .getByRole('button', { name: 'Continue' })
//     .waitFor({ state: 'visible', timeout: 5000 });

//   await page
//     .getByRole('button', { name: 'Continue' })
//     .click();
// } catch {
//   console.log('No active session popup found');
// }

  await page
    .getByText('Group Super Admin Profile')
    .click();

  await page
    .getByRole('button', { name: 'Submit' })
    .click();

  await page.context().storageState({
    path: 'playwright/.auth/user.json'
  });
});