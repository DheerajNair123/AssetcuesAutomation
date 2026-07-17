import { expect, Page } from '@playwright/test';

export class PhysicalTransferPage {
    constructor(private page: Page) {}

    async open() {
        await this.page
            .locator('div')
            .filter({ hasText: 'Transfers' })
            .nth(3)
            .hover();
        
            await this.page.waitForTimeout(1000);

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

        await this.page.waitForTimeout(2000); 
        // Wait for 3 seconds to ensure the page is loaded
        const row = this.page.locator('tbody tr', {
            has: this.page.getByText(transferNumber, { exact: true }),
        });

        await row.click();

        await this.selectAllAssets();

        // await this.page
        //     .getByRole('textbox', {
        //         name: /Enter/i,
        //     })
        //     .fill(remarks);

        await this.page
            .getByRole('button', {
                name: 'Initiate Physical Transfer',
            })
            .click();
        await this.page.waitForTimeout(2000);
    }

    private async selectAllAssets() {
        await this.page.waitForTimeout(1000); // Wait for 1 second to ensure the page is loaded

        // const checkboxes = this.page.locator(
        //     'tbody input[type="checkbox"]'
        // );
        const checkboxes = this.page.getByLabel('', { exact: true });
        // await this.page.getByLabel('', { exact: true }).check();

        const count = await checkboxes.count();

        for (let i = 0; i < count; i++) {
            await checkboxes.nth(i).check();
        }
    }
}