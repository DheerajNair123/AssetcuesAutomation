import { expect } from '@playwright/test';
import { PermissionGroupPage } from '../../PermissionGroup';

export class TransfersPermissionGroup extends PermissionGroupPage {

    async selectModule() {
        await this.page.waitForTimeout(1000);
         await this.page
            .getByRole('combobox', {
                name: /Module/i
            })
            .click();
    const transfersOption = this.page.getByRole('option', {
        name: 'Transfers',
        exact: true
    });

        // await transfersOption.waitFor({
        //     state: 'visible'
        // });

        await transfersOption.click();
    
        // await this.page
        //     .getByRole('option', {
        //         name: 'Allocation',
        //         exact: true
        //     })
        //     .click();
    }

    async enableAllTransfersPermissions() {
        await this.page.locator('#mat-mdc-checkbox-1-input').check();
        await this.page.locator('#mat-mdc-checkbox-2-input').check();
        await this.page.locator('#mat-mdc-checkbox-3-input').check();
        await this.page.locator('#mat-mdc-checkbox-4-input').check();
        // await this.page.locator('#mat-mdc-checkbox-5-input').check();
        // await this.page.locator('#mat-mdc-checkbox-6-input').check();
    }

    async createTransfersPermissionGroup(
        groupName: string
    ) {
        await this.clickAddNew();
        await this.enterPermissionGroupName(groupName);
        await this.selectCompanyApplicationUser();
        await this.selectModule(); // <-- use module method
        await this.enableAllTransfersPermissions();
        await this.submitPermissionGroup();
    }
}