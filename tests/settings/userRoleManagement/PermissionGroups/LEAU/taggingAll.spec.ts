import { test } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();
import { SettingsMenuPage } from '../../../../../pages/settings/SettingsMenuPage';
import { FieldSettingsPage } from '../../../../../pages/settings/Fields/FieldDrawerAssets';
import { TaggingPermissionGroup } from '../../../../../pages/settings/UserRoleManagement/PermissionGroup/LEAU/Tagging';
test.setTimeout(120000);

test('Create Tagging Permission Group', async ({ page }) => {
    const settingsMenu =
            new SettingsMenuPage(page);

        await page.goto(
            process.env.BASE_URL!
        );
    
        const permissionGroup = new TaggingPermissionGroup(page);
        await settingsMenu.openMenu(
            'User Role Management'
        );

    await permissionGroup.openPermissionGroups();
    await permissionGroup.createTaggingPermissionGroup(
        `Tagging_${Date.now()}`
    );
});