import { expect } from '@playwright/test';
import { PermissionGroupPage } from '../../PermissionGroup';

export class AssetsPermissionGroup extends PermissionGroupPage {

    async selectModule() {
        await this.page.waitForTimeout(1000);
         await this.page
            .getByRole('combobox', {
                name: /Module/i
            })
            .click();
    const assetsOption = this.page.getByRole('option', {
        name: 'Assets',
        exact: true
    });

        // await assetsOption.waitFor({
        //     state: 'visible'
        // });

        await assetsOption.click();
    
        // await this.page
        //     .getByRole('option', {
        //         name: 'Assets',
        //         exact: true
        //     })
        //     .click();
    }

    async enableAllAssetPermissions() {
        await this.page
            .locator('#mat-mdc-checkbox-1-input')
            .check();

        await this.page
            .locator('#mat-mdc-checkbox-2-input')
            .check();

        await this.page
            .locator('#mat-mdc-checkbox-3-input')
            .check();

        await this.page
            .locator('#mat-mdc-checkbox-4-input')
            .check();
    }

    async createAssetsPermissionGroup(
        groupName: string
    ) {
        await this.clickAddNew();
        await this.enterPermissionGroupName(groupName);
        await this.selectCompanyApplicationUser();
        await this.selectModule(); // <-- use module method
        await this.enableAllAssetPermissions();
        await this.submitPermissionGroup();
    }
}