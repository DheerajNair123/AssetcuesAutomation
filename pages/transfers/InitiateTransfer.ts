import { expect, Page } from '@playwright/test';

export class InitiateTransferPage {
    constructor(private page: Page) {}

    async openInitiateTransfer() {
        await this.page
            .locator('div')
            .filter({ hasText: 'Transfers' })
            .nth(3)
            .hover();

        await this.page
            .getByRole('link', { name: 'Initiate Transfer' })
            .click();
    }

    async createInterStateTransfer() {
        await this.page.waitForTimeout(5000);
        // Transfer Type
        await this.page.locator('#mat-select-value-1').click();
        await this.page
            .getByRole('option', { name: 'Inter-State Transfer' })
            // .getByRole('option', { name: 'Intra-State Transfer' })
            // .getByRole('option', { name: 'Sub Location Transfer' })
            .click();

        // Current Site
        await this.page.locator('#mat-select-value-3').click();
        await this.page
            .getByRole('option', { name: 'DE_02 | Dwarka' })
            .click();

        // Reason
        await this.page
            .getByRole('textbox', {
                name: 'Describe the reason or',
            })
            .fill('This is a test for Inter automation');

        await this.page
            .getByRole('button', {
                name: 'Next: Additional Information',
            })
            .click();

        // Destination Site
        await this.page.locator('#mat-select-value-5').click();
        await this.page
            .getByRole('option', {
                name: 'WE_01 | Kolkata',
            })
            .click();

        // Destination Cost Center
        await this.page.locator('#mat-select-value-7').click();
        await this.page
            .getByRole('option', {
                name: 'P1_CC_N001 | P1_NI_Research',
            })
            .click();

        await this.page
            .getByRole('button', {
                name: 'Next: Select Assets',
            })
            .click();

        // Asset Selection
        await this.page
            .getByRole('button', {
                name: 'Advance Search',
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

        await this.page
            .getByRole('button', {
                name: 'Search Assets',
            })
            .click();

        // Select first 3 assets
        await this.page.locator('#mat-mdc-checkbox-2-input').check();
        await this.page.locator('#mat-mdc-checkbox-3-input').check();
        await this.page.locator('#mat-mdc-checkbox-4-input').check();

        await this.page
            .getByRole('button', {
                name: 'Add to List (3)',
            })
            .click();

        await this.page
            .getByRole('button', {
                name: 'Next: Review & Submit',
            })
            .click();

        await this.page
            .getByRole('button', {
                name: 'Submit Transfer Request',
            })
            .click();

        // Optional Success Validation
        // await expect(this.page.getByText(/Transfer created/i)).toBeVisible();
    }
}