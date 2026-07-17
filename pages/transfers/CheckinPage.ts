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

        await this.page.getByText(location).click();
        // await this.page.getByText(location).nth(1).click();

        for (const asset of assetNumbers) {
            await this.page.waitForTimeout(2000);
            await this.page.locator('.mat-mdc-header-cell.mdc-data-table__header-cell.cdk-header-cell.table-th-bg-grey.table-header-dynamic.cdk-column-assetnumber > span > .flex > .mat-icon > svg').click();
            await this.page.getByRole('textbox', { name: 'Search' }).fill(asset);
            await this.page.getByRole('textbox', { name: 'Search' }).press('Enter');
            // await this.page.getByRole('row', { name: 'FAR 18/0 16-07-2026 Trial 18' }).getByLabel('').check();
  

            const row = this.page.locator('tbody tr', {
                has: this.page.getByText(asset)
            });

            await row.locator('input[type="checkbox"]').check();
            // await this.page.getByLabel('', { exact: true }).check();
            
            await this.page.waitForTimeout(2000); // Wait for 1 second to ensure the action is completed // Wait for 1 second to ensure the action is completed
            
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
        await this.page
            .getByText('clear', { exact: true })
            .click();
        }

        // await this.page
        //     .getByRole('button', {
        //         name: 'CheckIn Selected Assets'
        //     })
        //     .click();

        // await this.page
        //     .getByRole('combobox')
        //     .selectOption({ index: 1 });

        // await this.page
        //     .getByRole('textbox', {
        //         name: /Sub Location/
        //     })
        //     .fill(subLocation);

        // await this.page
        //     .getByRole('button', {
        //         name: 'CheckIn',
        //         exact: true
        //     })
        //     .click();
    }
}