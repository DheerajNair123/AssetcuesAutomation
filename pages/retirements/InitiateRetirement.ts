import { Page } from '@playwright/test';

export type RetirementData = {
    site: string;
    retirementType: 'Sale';
    comment: string;
    retirementTo: 'Employee';
    employeeName: string;
    actualSaleValue: string;
};

export class InitiateRetirementPage {
    constructor(private page: Page) {}

    async openInitiateRetirement() {
        await this.page
            .locator('div')
            .filter({ hasText: 'Retirements' })
            .nth(3)
            .hover();

        await this.page
            .getByRole('link', { name: 'Initiate Retirement' })
            .click();
    }

    async createSaleRetirement(data: RetirementData) {
        // Select Site
        await this.page.locator('#mat-select-value-1').click();
        await this.page.getByRole('option', {
            name: data.site,
        }).click();

        // Retirement Type
        await this.page.getByRole('radio', {
            name: data.retirementType,
        }).click();

        // Comment
        await this.page.getByRole('textbox', {
            name: 'Enter your comment.',
        }).fill(data.comment);

        // Continue
        await this.page.getByRole('button', {
            name: 'Continue to Asset Selection',
        }).click();

        // Retirement To
        await this.page.getByRole('radio', {
            name: `${data.retirementTo} Internal staff member`,
        }).click();

        // Open Employee dropdown
        await this.page.locator('#mat-select-value-5').click();

        await this.page.getByRole('option', {
    name: new RegExp(data.employeeName, 'i'),
}).click();

        // Select Employee
        // await overlay.getByRole('option', {
        //     name: new RegExp(data.employeeName, 'i'),
        // }).click();

        // Sale Value
        await this.page
            .getByPlaceholder('Enter Actual Sale Value_')
            .fill(data.actualSaleValue);

        await this.page.getByRole('button', {
            name: 'Next: Select Assets',
        }).click();

        await this.page.waitForTimeout(1000);
            // Asset Selection
        await this.searchAndSelectAssets();

        // Review
        await this.page.getByRole('button', {
            name: 'Next: Review & Submit',
        }).click();

        // Submit
        await this.page.getByRole('button', {
            name: 'Submit Retirement Request',
        }).click();
    }

    private async searchAndSelectAssets() {
        await this.page
            .getByRole('button', {
                name: 'Advanced Search',
            })
            .click();

        await this.page
            .getByRole('combobox')
            .first()
            .selectOption('AssetNumber');

        await this.page
            .getByRole('combobox')
            .nth(1)
            .selectOption('isNonEmpty');

        await this.page.getByRole('button', {
            name: 'Search Assets',
        }).click();
        await this.page.waitForTimeout(6000);
        await this.page.locator('#mat-mdc-checkbox-2-input').check();
        await this.page.locator('#mat-mdc-checkbox-3-input').check();
        await this.page.locator('#mat-mdc-checkbox-4-input').check();

        await this.page.getByRole('button', {
            name: 'Add to List (3)',
        }).click();
    }
}