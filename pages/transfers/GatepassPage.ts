import { Page, expect } from '@playwright/test';

export class GatePassPage {

    constructor(private page: Page) {}

    async open() {

        await this.page
            .locator('div')
            .filter({ hasText: 'GatePass' })
            .nth(3)
            .click();

        await this.page
            .getByRole('link', {
                name: 'GatePass'
            })
            .click();

        await expect(this.page.locator('table')).toBeVisible();
    }

    async checkOutAssets(assetNumbers: string[]) {

        await this.open();

        for (const asset of assetNumbers) {

            const row = this.page.locator('tbody tr', {
                has: this.page.getByText(asset)
            });

            await row.locator('input[type="checkbox"]').check();
        }

        await this.page
            .getByRole('button', {
                name: 'Check Out'
            })
            .click();

        await this.page
            .getByRole('button', {
                name: 'Check Out'
            })
            .click();
    }
}