import { test } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

import { SettingsMenuPage } from '../../../../../pages/settings/SettingsMenuPage';
import { ProfilesPage } from '../../../../../pages/settings/UserRoleManagement/Profiles/LEAU/AllLEAU';

test.setTimeout(120000);

test('Create Profile', async ({ page }) => {
    const settingsMenu = new SettingsMenuPage(page);

    await page.goto(process.env.BASE_URL!);

    const profilesPage = new ProfilesPage(page);

    await settingsMenu.openMenu('User Role Management');

    await profilesPage.openProfiles();
    await profilesPage.clickAddNew();

    await profilesPage.createProfile(
        `Test_${Date.now()}`
    );
    await profilesPage.clickSubmit();
});