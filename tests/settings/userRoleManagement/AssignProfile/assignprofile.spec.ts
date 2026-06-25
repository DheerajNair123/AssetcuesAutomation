import { test } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();
import { SettingsMenuPage } from '../../../../pages/SettingsMenuPage';

import {AssignProfile} from '../../../../pages/UserRoleManagement/AssignProfile/Assignprofile';
// test.setTimeout(120000);

test('Assign LE Application User Profile', async ({ page }) => {
    const settingsMenu = new SettingsMenuPage(page);
    
    await page.goto(
            process.env.BASE_URL!
        );
    await settingsMenu.openMenu(
            'User Role Management'
        );

    
    const assignProfile = new AssignProfile(page);

    // await settingsMenu.openUsers();

    // await assignProfile.assignLEApplicationUserProfile();
    await assignProfile.assignGroupApplicationUserProfile();
    // await assignProfile.assignLEAdminProfile();
    // await assignProfile.assignLESuperAdminProfile();
});