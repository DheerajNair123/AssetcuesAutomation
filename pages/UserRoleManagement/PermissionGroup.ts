import { expect, Page } from '@playwright/test';

export class PermissionGroup {
    constructor(private page: Page) {}
    

    // async openUserRoleManagement() {
    //     await this.page
    //         .getByRole('link', { name: 'User Role Management' })
    //         .click();
    // }

    async openPermissionGroups() {
        await this.page
            .locator('span')
            .filter({ hasText: 'Permission Groups' })
            .first()
            .click();
    }

    async clickAddNew() {
        await this.page
            .getByRole('button', { name: 'Add New' })
            .click();
    }

    async enterPermissionGroupName(groupName: string) {
        await this.page
            .getByRole('textbox', { name: 'Permission Group Name' })
            .fill(groupName);
    }

    async selectCompanyApplicationUser() {
        await this.page.locator('#mat-select-value-7').click();

        await this.page
            .locator('span')
            .filter({ hasText: /^Company Application User$/ })
            .click();
    }

    async selectAssetsModule() {
        await this.page.locator('#mat-select-value-9').click();
        
        const moduleDropdown = this.page.getByRole('combobox', {
        name: /Module/i
    });
        // await moduleDropdown.click();
        await this.page
            .getByText('Assets', { exact: true })
            .click();
    }

    async enableAllAssetPermissions() {
        await this.page.locator('#mat-mdc-checkbox-1-input').check();
        await this.page.locator('#mat-mdc-checkbox-2-input').check();
        await this.page.locator('#mat-mdc-checkbox-3-input').check();
        await this.page.locator('#mat-mdc-checkbox-4-input').check();
    }

    async submitPermissionGroup() {
        await this.page
            .getByRole('button', { name: 'Submit' })
            .click();
    }

    async createAssetsPermissionGroup(groupName: string) {
        await this.clickAddNew();
        await this.enterPermissionGroupName(groupName);
        await this.selectCompanyApplicationUser();
        await this.selectAssetsModule();
        await this.enableAllAssetPermissions();
        await this.submitPermissionGroup();
    }
}