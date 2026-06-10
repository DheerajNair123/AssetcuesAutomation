import { test } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();
import { SettingsMenuPage } from '../../../../../pages/SettingsMenuPage';
import { FieldSettingsPage } from '../../../../../pages/Fields/FieldDrawerAssets';
import {  MastersPermissionGroup } from '../../../../../pages/UserRoleManagement/PermissionGroup/LEAU/Masters';
test.setTimeout(120000);

test('Create Masters Permission Group', async ({ page }) => {
    const settingsMenu =
            new SettingsMenuPage(page);

        await page.goto(
            process.env.BASE_URL!
        );
    
        const permissionGroup = new MastersPermissionGroup(page);
        await settingsMenu.openMenu(
            'User Role Management'
        );

    await permissionGroup.openPermissionGroups();
    await permissionGroup.createMastersPermissionGroup(
        `Masters_${Date.now()}`
    );
});