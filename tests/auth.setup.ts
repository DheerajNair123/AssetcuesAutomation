import { test as setup } from '@playwright/test';
import dotenv from 'dotenv';
import { CommonPage } from '../pages/CommonPage';

dotenv.config();

setup('authenticate', async ({ page }) => {
const commonPage = new CommonPage(page);
const start = Date.now();
  await page.goto(
    'https://qasuccess.tracknmanage.com',
    {
    waitUntil: 'domcontentloaded',
    timeout: 60000
    }
  );
  console.log(
  `Load time: ${Date.now() - start} ms`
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
  // .getByText('Group Super Admin Profile')
  .getByText('LE Application User Profile').nth(1)
  .click();

await page
  .getByRole('button', {
      name: 'Submit'
  })
  .click();
await page.waitForTimeout(5000);

// console.log(
//   'Settings Icon Count:',
//   await page
//     .locator('mat-icon[data-mat-icon-name="settings"]')
//     .count()
// );

console.log(
  'Current URL:',
  page.url()
);
const storage = await page.evaluate(() => ({
    localStorage: { ...localStorage },
    sessionStorage: { ...sessionStorage }
}));

// console.log(JSON.stringify(storage, null, 2));
await page.context().storageState({
    path: 'playwright/.auth/user.json'
});
});