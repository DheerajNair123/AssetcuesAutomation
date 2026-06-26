import { expect } from '@playwright/test';
import { PermissionGroupPage } from '../../PermissionGroup';

export class MastersPermissionGroup extends PermissionGroupPage {

    async selectModule() {
        await this.page.waitForTimeout(1000);
         await this.page
            .getByRole('combobox', {
                name: /Module/i
            })
            .click();
    const mastersOption = this.page.getByRole('option', {
        name: 'Masters',
        exact: true
    });

        // await mastersOption.waitFor({
        //     state: 'visible'
        // });

        await mastersOption.click();
    
        // await this.page
        //     .getByRole('option', {
        //         name: 'Masters',
        //         exact: true
        //     })
        //     .click();
    }

    async enableAllMastersPermissions() {
        await this.page.locator('#mat-mdc-checkbox-1-input').check();
        await this.page.locator('#mat-mdc-checkbox-2-input').check();
        await this.page.locator('#mat-mdc-checkbox-3-input').check();
        await this.page.locator('#mat-mdc-checkbox-4-input').check();
        await this.page.locator('#mat-mdc-checkbox-5-input').check();
        await this.page.locator('#mat-mdc-checkbox-6-input').check();
    }

    async createMastersPermissionGroup(
        groupName: string
    ) {
        await this.clickAddNew();
        await this.enterPermissionGroupName(groupName);
        await this.selectGroupAdmin();
        await this.selectModule(); // <-- use module method
        await this.enableAllMastersPermissions();
        await this.submitPermissionGroup();
    }
}