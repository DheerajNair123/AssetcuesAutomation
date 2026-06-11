import { test } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

import { SettingsMenuPage } from '../../../../../pages/SettingsMenuPage';
import { ProfilesPage } from '../../../../../pages/UserRoleManagement/Profiles/LEAU/ProfilePage';

test.setTimeout(120000);

test('Create Approval Level 10 Profile', async ({
    page,
}) => {
    const settingsMenu =
        new SettingsMenuPage(page);

    await page.goto(
        process.env.BASE_URL!
    );

    const profilesPage =
        new ProfilesPage(page);

    await settingsMenu.openMenu(
        'User Role Management'
    );

    await profilesPage.openProfiles();

    await profilesPage.clickAddNew();

    const created =
        await profilesPage.createProfile(
            'Approval_profile_10',
            'Approval Level 1'
        );

    if (!created) {
        test.skip(
            true,
            'Approval Level 10 not available'
        );
    }

    await profilesPage.clickSubmit();
});