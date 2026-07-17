import { Page, expect } from '@playwright/test';

export class CheckInPage {

    constructor(private page: Page) {}

    async open() {

        await this.page
            .locator('div')
            .filter({ hasText: 'Transfers' })
            .nth(3)
            .click();

        await this.page
            .getByRole('link', {
                name: 'Check In'
            })
            .click();

        await this.page.waitForTimeout(1000); // Wait for 1 second to ensure the page is loaded
        // await expect(this.page.locator('table')).toBeVisible();
    }

    async checkInAssets(
        location: string,
        assetNumbers: string[],
        subLocation: string
    ) {
        
        await this.page.waitForTimeout(1000); // Wait for 2 seconds to ensure the page is loaded

        await this.open();

        await this.page
            .getByRole('button', {
                name: /Location:/
            })
            .click();

        await this.page.getByText(location).nth(1).click();

        for (const asset of assetNumbers) {

            const row = this.page.locator('tbody tr', {
                has: this.page.getByText(asset)
            });

            await row.locator('input[type="checkbox"]').check();
        }

        await this.page
            .getByRole('button', {
                name: 'CheckIn Selected Assets'
            })
            .click();

        await this.page
            .getByRole('combobox')
            .selectOption({ index: 1 });

        await this.page
            .getByRole('textbox', {
                name: /Sub Location/
            })
            .fill(subLocation);

        await this.page
            .getByRole('button', {
                name: 'CheckIn',
                exact: true
            })
            .click();
    }
}