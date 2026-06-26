import { test } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();
import { SettingsMenuPage } from '../../../../../pages/settings/SettingsMenuPage';
import { FieldSettingsPage } from '../../../../../pages/settings/Fields/FieldDrawerAssets';
import {  DashboardAndAnalyticsPermissionGroup } from '../../../../../pages/settings/UserRoleManagement/PermissionGroup/LEAU/DashboardandAnalytics';
test.setTimeout(120000);

test('Create Dashboard and Analytics Permission Group', async ({ page }) => {
    const settingsMenu =
            new SettingsMenuPage(page);

        await page.goto(
            process.env.BASE_URL!
        );
    
        const permissionGroup = new DashboardAndAnalyticsPermissionGroup(page);
        await settingsMenu.openMenu(
            'User Role Management'
        );

    await permissionGroup.openPermissionGroups();
    await permissionGroup.createDashboardAndAnalyticsPermissionGroup(
        `DashboardAndAnalytics_${Date.now()}`
    );
});