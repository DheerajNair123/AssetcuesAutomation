import { expect } from '@playwright/test';
import { PermissionGroupPage } from '../../PermissionGroup';

export class SettingsPermissionGroup extends PermissionGroupPage {

    async selectModule() {
        await this.page.waitForTimeout(1000);
         await this.page
            .getByRole('combobox', {
                name: /Module/i
            })
            .click();
    const settingsOption = this.page.getByRole('option', {
        name: 'Settings',
        exact: true
    });

        // await settingsOption.waitFor({
        //     state: 'visible'
        // });

        await settingsOption.click();
    
        // await this.page
        //     .getByRole('option', {
        //         name: 'Settings',
        //         exact: true
        //     })
        //     .click();
    }

    async enableAllSettingsPermissions() {
        await this.page.locator('#mat-mdc-checkbox-1-input').check();
        await this.page.locator('#mat-mdc-checkbox-2-input').check();
        await this.page.locator('#mat-mdc-checkbox-3-input').check();
        await this.page.locator('#mat-mdc-checkbox-4-input').check();
        await this.page.locator('#mat-mdc-checkbox-5-input').check();
        await this.page.locator('#mat-mdc-checkbox-6-input').check();
        await this.page.locator('#mat-mdc-checkbox-7-input').check();
        await this.page.locator('#mat-mdc-checkbox-8-input').check();
        await this.page.locator('#mat-mdc-checkbox-9-input').check();
        await this.page.locator('#mat-mdc-checkbox-10-input').check();
        await this.page.locator('#mat-mdc-checkbox-11-input').check();
    }

    async createSettingsPermissionGroup(
        groupName: string
    ) {
        await this.clickAddNew();
        await this.enterPermissionGroupName(groupName);
        await this.selectCompanyAdmin();
        await this.selectModule(); // <-- use module method
        await this.enableAllSettingsPermissions();
        await this.submitPermissionGroup();
    }
}