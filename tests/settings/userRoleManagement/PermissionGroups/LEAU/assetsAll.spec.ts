import { test } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();
import { AssetsPermissionGroup } from '../../../../../pages/UserRoleManagement/PermissionGroup/LEAU/Assets';
import { SettingsMenuPage } from '../../../../../pages/SettingsMenuPage';
import { FieldSettingsPage } from '../../../../../pages/Fields/FieldDrawerAssets';
test.setTimeout(120000);

test('Create Assets Permission Group', async ({ page }) => {
    const settingsMenu =
            new SettingsMenuPage(page);

        await page.goto(
            process.env.BASE_URL!
        );
    
        const permissionGroup = new AssetsPermissionGroup(page);
        await settingsMenu.openMenu(
            'User Role Management'
        );

    await permissionGroup.openPermissionGroups();
    await permissionGroup.createAssetsPermissionGroup(
        `Assets_${Date.now()}`
    );
});