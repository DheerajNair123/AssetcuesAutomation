import { expect, Page } from '@playwright/test';

export class PhysicalTransferPage {
    constructor(private page: Page) {}

    async open() {
        await this.page
            .locator('div')
            .filter({ hasText: 'Transfers' })
            .nth(3)
            .hover();

        await this.page
            .getByRole('link', {
                name: 'Initiate Physical Tranfer',
            })
            .click();
            await this.page.waitForTimeout(1000);
        // await expect(this.page).toHaveURL(/initiate-physical-transfer/);
    }

    async initiatePhysicalTransfer(
        transferNumber: string,
        remarks: string
    ) {
        await this.open();

        const row = this.page.locator('tbody tr', {
            has: this.page.getByText(transferNumber, { exact: true }),
        });

        await row.click();

        await this.selectAllAssets();

        await this.page
            .getByRole('textbox', {
                name: /Enter/i,
            })
            .fill(remarks);

        await this.page
            .getByRole('button', {
                name: 'Initiate Physical Transfer',
            })
            .click();
    }

    private async selectAllAssets() {
        const checkboxes = this.page.locator(
            'tbody input[type="checkbox"]'
        );

        const count = await checkboxes.count();

        for (let i = 0; i < count; i++) {
            await checkboxes.nth(i).check();
        }
    }
}