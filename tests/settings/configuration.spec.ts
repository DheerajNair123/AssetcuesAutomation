import { test } from '@playwright/test';
import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import { LoginPage } from '../../pages/LoginPage';
import { DashboardPage } from '../../pages/DashboardPage';
import { SettingsMenuPage } from '../../pages/SettingsMenuPage';
import { ConfigurationPage } from '../../pages/ConfigurationPage';

test('TC_01 Verify Configuration Screen', async ({ page }) => {
    dotenv.config();
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);
    const settingsMenu = new SettingsMenuPage(page);
    const configurationPage = new ConfigurationPage(page);

    console.log('APP_USERNAME:', process.env.APP_USERNAME);
console.log('APP_PASSWORD:', process.env.APP_PASSWORD);

    await loginPage.login(
        process.env.APP_USERNAME!,
        process.env.APP_PASSWORD!
    );

    await dashboardPage.selectProfile();

    await settingsMenu.openMenu('Configurations');

    await configurationPage.verifyConfigurationScreenLoaded();
});