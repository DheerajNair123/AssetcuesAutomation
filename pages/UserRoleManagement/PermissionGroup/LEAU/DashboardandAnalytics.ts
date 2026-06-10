import { expect } from '@playwright/test';
import { PermissionGroupPage } from '../../PermissionGroup';

export class DashboardAndAnalyticsPermissionGroup extends PermissionGroupPage {

    async selectModule() {
        await this.page.waitForTimeout(1000);
         await this.page
            .getByRole('combobox', {
                name: /Module/i
            })
            .click();
    const dashboardAndAnalyticsOption = this.page.getByRole('option', {
        name: 'Dashboard and Analytics',
        exact: true
    });

        // await dashboardAndAnalyticsOption.waitFor({
        //     state: 'visible'
        // });

        await dashboardAndAnalyticsOption.click();
    
        // await this.page
        //     .getByRole('option', {
        //         name: 'Dashboard and Analytics',
        //         exact: true
        //     })
        //     .click();
    }

    async enableAllDashboardAndAnalyticsPermissions() {
        await this.page.locator('#mat-mdc-checkbox-1-input').check();
        await this.page.locator('#mat-mdc-checkbox-2-input').check();
        await this.page.locator('#mat-mdc-checkbox-3-input').check();
        await this.page.locator('#mat-mdc-checkbox-4-input').check();
        await this.page.locator('#mat-mdc-checkbox-5-input').check();
        await this.page.locator('#mat-mdc-checkbox-6-input').check();
        await this.page.locator('#mat-mdc-checkbox-7-input').check();
    }

    async createDashboardAndAnalyticsPermissionGroup(
        groupName: string
    ) {
        await this.clickAddNew();
        await this.enterPermissionGroupName(groupName);
        await this.selectCompanyApplicationUser();
        await this.selectModule(); // <-- use module method
        await this.enableAllDashboardAndAnalyticsPermissions();
        await this.submitPermissionGroup();
    }
}