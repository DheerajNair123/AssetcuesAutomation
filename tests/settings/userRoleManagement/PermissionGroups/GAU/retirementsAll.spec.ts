import { test } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();
import { SettingsMenuPage } from '../../../../../pages/SettingsMenuPage';
import { FieldSettingsPage } from '../../../../../pages/Fields/FieldDrawerAssets';
import {  RetirementsPermissionGroup } from '../../../../../pages/UserRoleManagement/PermissionGroup/LEAU/Retirements';
test.setTimeout(120000);

test('Create Retirements Permission Group', async ({ page }) => {
    const settingsMenu =
            new SettingsMenuPage(page);

        await page.goto(
            process.env.BASE_URL!
        );
    
        const permissionGroup = new RetirementsPermissionGroup(page);
        await settingsMenu.openMenu(
            'User Role Management'
        );

    await permissionGroup.openPermissionGroups();
    await permissionGroup.createRetirementsPermissionGroup(
        `Retirements_${Date.now()}`
    );
});