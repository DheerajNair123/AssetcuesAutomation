import { expect } from '@playwright/test';
import { PermissionGroupPage } from '../../PermissionGroup';

export class AllocationPermissionGroup extends PermissionGroupPage {

    async selectModule() {
        await this.page.waitForTimeout(1000);
         await this.page
            .getByRole('combobox', {
                name: /Module/i
            })
            .click();
    const allocationOption = this.page.getByRole('option', {
        name: 'Allocation',
        exact: true
    });

        // await allocationOption.waitFor({
        //     state: 'visible'
        // });

        await allocationOption.click();
    
        // await this.page
        //     .getByRole('option', {
        //         name: 'Allocation',
        //         exact: true
        //     })
        //     .click();
    }

    async enableAllAllocationPermissions() {
        await this.page.locator('#mat-mdc-checkbox-1-input').check();
        await this.page.locator('#mat-mdc-checkbox-2-input').check();
        await this.page.locator('#mat-mdc-checkbox-3-input').check();
        await this.page.locator('#mat-mdc-checkbox-4-input').check();
        await this.page.locator('#mat-mdc-checkbox-5-input').check();
        await this.page.locator('#mat-mdc-checkbox-6-input').check();
    }

    async createAllocationPermissionGroup(
        groupName: string
    ) {
        await this.clickAddNew();
        await this.enterPermissionGroupName(groupName);
        await this.selectCompanyApplicationUser();
        await this.selectModule(); // <-- use module method
        await this.enableAllAllocationPermissions();
        await this.submitPermissionGroup();
    }
}