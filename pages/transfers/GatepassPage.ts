import { Page, expect } from '@playwright/test';

export class GatePassPage {

    constructor(private page: Page) {}

    async open() {

        await this.page
            .locator('div').filter({ hasText: 'GatePass' }).nth(3)
            .click();

        // await this.page.pause();

        await this.page
            .getByRole('link', {
                name: 'GatePass'
            })
            .click();

        await this.page.waitForTimeout(1000); // Wait for 1 second to ensure the page is loaded
        // await expect(this.page.locator('table')).toBeVisible();
    }

    async checkOutAssets(assetNumbers: string[]) {

        await this.open();
        await this.page.getByText('CheckOut', { exact: true }).click();

        for (const asset of assetNumbers) {

            const row = this.page.locator('tbody tr').filter({
        has: this.page.getByText(asset, { exact: true })
    });

    await row.locator('input[type="checkbox"]').check();
        }

        await this.page
            .getByRole('button', {
                name: 'Check Out'
            })
            .click();
  
        await this.page.waitForTimeout(1000); // Wait for 1 second to ensure the action is completed

        await this.page
            .getByRole('button', {
                name: 'Check Out'
            })
            .click();

            
    await this.page.waitForTimeout(2000); // Wait for 2 seconds to let toaster appear
    }
}