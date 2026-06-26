import { test } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();
import { SettingsMenuPage } from '../../../../../pages/settings/SettingsMenuPage';
import { FieldSettingsPage } from '../../../../../pages/settings/Fields/FieldDrawerAssets';
import {  SettingsPermissionGroup } from '../../../../../pages/settings/UserRoleManagement/PermissionGroup/LA/Settings';

test.setTimeout(120000);

test('Create Settings Permission Group', async ({ page }) => {
    const settingsMenu =
            new SettingsMenuPage(page);

        await page.goto(
            process.env.BASE_URL!
        );
    
        const permissionGroup = new SettingsPermissionGroup(page);
        await settingsMenu.openMenu(
            'User Role Management'
        );

    await permissionGroup.openPermissionGroups();
    await permissionGroup.createSettingsPermissionGroup(
        `Settings_${Date.now()}`
    );
});