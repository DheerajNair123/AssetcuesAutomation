import { expect } from '@playwright/test';
import { PermissionGroupPage } from '../../PermissionGroup';

export class GatepassPermissionGroup extends PermissionGroupPage {

    async selectModule() {
        await this.page.waitForTimeout(1000);
         await this.page
            .getByRole('combobox', {
                name: /Module/i
            })
            .click();
    const gatepassOption = this.page.getByRole('option', {
        name: 'Gatepass',
        exact: true
    });

        // await gatepassOption.waitFor({
        //     state: 'visible'
        // });

        await gatepassOption.click();
    
        // await this.page
        //     .getByRole('option', {
        //         name: 'Gatepass',
        //         exact: true
        //     })
        //     .click();
    }

    async enableAllGatepassPermissions() {
        await this.page.locator('#mat-mdc-checkbox-1-input').check();
        await this.page.locator('#mat-mdc-checkbox-2-input').check();
        await this.page.locator('#mat-mdc-checkbox-3-input').check();
        await this.page.locator('#mat-mdc-checkbox-4-input').check();
        await this.page.locator('#mat-mdc-checkbox-5-input').check();
        await this.page.locator('#mat-mdc-checkbox-6-input').check();
        await this.page.locator('#mat-mdc-checkbox-7-input').check();
    }

    async createGatepassPermissionGroup(
        groupName: string
    ) {
        await this.clickAddNew();
        await this.enterPermissionGroupName(groupName);
        await this.selectCompanyApplicationUser();
        await this.selectModule(); // <-- use module method
        await this.enableAllGatepassPermissions();
        await this.submitPermissionGroup();
    }
}