import { Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';

export async function loginAndSelectProfile(page: Page) {

    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginPage.login(
        process.env.APP_USERNAME!,
        process.env.APP_PASSWORD!
    );

    await dashboardPage.selectProfile();
}