import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { DashboardPage } from '../../pages/DashboardPage';
import dotenv from 'dotenv';

dotenv.config();
test.setTimeout(120000);
test('Login Successfully', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const dashboard = new DashboardPage(page);

  await loginPage.login(
    process.env.USERNAME!,
    process.env.PASSWORD!
  );

  await dashboard.selectProfile();

  await expect(page).toHaveURL(/dashboard/i);
});