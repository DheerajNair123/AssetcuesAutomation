import { test } from '@playwright/test';
import { SettingsMenuPage } from '../../pages/settings/SettingsMenuPage';
import { ConfigurationPage } from '../../pages/settings/ConfigurationPage';
import { loginAndSelectProfile } from '../../utils/loginHelper';
import dotenv from 'dotenv';

dotenv.config();

test('TC_01 Verify Configuration Screen', async ({ page }) => {

    // await loginAndSelectProfile(page);
    await page.goto(process.env.BASE_URL!);

    console.log('URL after goto:', page.url());

    await page.waitForTimeout(5000);
    const settingsMenu = new SettingsMenuPage(page);
    const configurationPage = new ConfigurationPage(page);

    await settingsMenu.openMenu('Configurations');
  await page.waitForTimeout(5000);
    await configurationPage.verifyConfigurationScreenLoaded();
});