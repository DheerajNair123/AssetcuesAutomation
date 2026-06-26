import { test } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();
import { TransfersPermissionGroup } from '../../../../../pages/settings/UserRoleManagement/PermissionGroup/LEAU/Transfers';
import { SettingsMenuPage } from '../../../../../pages/settings/SettingsMenuPage';
// test.setTimeout(120000);

test('Create Transfers Permission Group', async ({ page }) => {
    const settingsMenu =
            new SettingsMenuPage(page);

        await page.goto(
            process.env.BASE_URL!
        );
    
        const permissionGroup = new TransfersPermissionGroup(page);
        await settingsMenu.openMenu(
            'User Role Management'
        );

    await permissionGroup.openPermissionGroups();
    await permissionGroup.createTransfersPermissionGroup(
        `Transfers_${Date.now()}`
    );
});