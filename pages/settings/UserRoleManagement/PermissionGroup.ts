import { Page } from '@playwright/test';

export class PermissionGroupPage {
    constructor(protected page: Page) {}
    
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
            .getByRole('textbox', {
                name: 'Permission Group Name'
            })
            .fill(groupName);
    }

    async selectCompanyApplicationUser() {
        await this.page
            .getByRole('combobox', {
                name: /Access Category/i
            })
            .click();

        await this.page
            .getByRole('option', {
                name: 'Company Application User',
                exact: true
            })
            .click();
    }
    async selectCompanyAdmin() {
        await this.page
            .getByRole('combobox', {
                name: /Access Category/i
            })
            .click();

        await this.page
            .getByRole('option', {
                name: 'Company Admin',
                exact: true
            })
            .click();
    }

    async selectGroupAdmin() {
        await this.page
            .getByRole('combobox', {
                name: /Access Category/i
            })
            .click();

        await this.page
            .getByRole('option', {
                name: 'Group Admin',
                exact: true
            })
            .click();
    }

    async selectGroupApplicationUser() {
        await this.page
            .getByRole('combobox', {
                name: /Access Category/i
            })
            .click();

        await this.page
            .getByRole('option', {
                name: 'Group Application User',
                exact: true
            })
            .click();
    }

    
    async submitPermissionGroup() {
        await this.page
            .getByRole('button', { name: 'Submit' })
            .click();
        await this.page.waitForTimeout(1000);   
    }
}