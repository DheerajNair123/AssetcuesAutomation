import { test } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();
import { SettingsMenuPage } from '../../../../../pages/SettingsMenuPage';
import { FieldSettingsPage } from '../../../../../pages/Fields/FieldDrawerAssets';
import { GatepassPermissionGroup } from '../../../../../pages/UserRoleManagement/PermissionGroup/LEAU/Gatepass';
test.setTimeout(120000);

test('Create Allocation Permission Group', async ({ page }) => {
    const settingsMenu =
            new SettingsMenuPage(page);

        await page.goto(
            process.env.BASE_URL!
        );
    
        const permissionGroup = new GatepassPermissionGroup(page);
        await settingsMenu.openMenu(
            'User Role Management'
        );

    await permissionGroup.openPermissionGroups();
    await permissionGroup.createGatepassPermissionGroup(
        `Gatepass_${Date.now()}`
    );
});