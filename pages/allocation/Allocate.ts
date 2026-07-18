import { test, expect, Page } from '@playwright/test';

export class AllocatePage {
    constructor(private page: Page) {}
    async open() {
        await this.page
            .locator('div')
            .filter({ hasText: 'Allocation' })
            .nth(2)
            .click();
        await this.page
            .getByRole('link', {
                name: 'Allocate Assets',
            }).first()
            .click();
        await this.page.waitForTimeout(1000); // Wait for 1 second to ensure the page is loaded
    }

    async allocateAssets(
        assetNumbers: string[],
        employeename: string
    ) {
        await this.open();
        await this.page.locator('#mat-select-value-3').click();
        
        await this.page
            .getByRole('textbox', { name: 'Search...' })
            .click({ force: true });
            await this.page.waitForTimeout(1000); // Wait for 1 second to ensure the page is loaded
        await this.page.keyboard.type(employeename);
        // await this.page
        //     .getByRole('textbox', { name: 'Search...' })
        //     .fill(employeename);

        // await this.page.getByText(new RegExp(employeename, 'i')).click();
        await this.page
            .locator('[role="listbox"]')
            .getByText(new RegExp(employeename, 'i'))
            .click();
        await this.page.getByRole('button', { name: 'Open calendar' }).first().click();
        await this.page.getByRole('button', { name: 'July 19,' }).click();

        await this.page.waitForTimeout(1000); // Wait for 1 second to ensure the page is loaded

        await this.page.locator('#mat-select-value-7').click();
        await this.page.getByText('Single Use Returnable').click();

        await this.page.getByRole('button', { name: 'Next Step' }).click();

        await this.searchAssetAndSelect(assetNumbers);

        await this.page.getByRole('button', { name: 'Allocate Assets' }).click();
        
        await this.page.getByRole('button', { name: 'Submit Allocation' }).click();
        
        // await this.page.getByRole('row', { name: 'Asset Number_S Asset Name_S' }).getByLabel('')

        // await this.page.getByText('Unconfirmed Allocations').click();

        }


private async searchAssetAndSelect(assetNumbers: string[]) {
    for (const asset of assetNumbers) {
            // await this.searchAsset(asset);
            const found = await this.searchAsset(asset);

         if (!found) {
            continue;
            }
            await this.addSelectedAsset();
    }
        // await this.addSelectedAsset();
}

private async searchAsset(assetNumber: string): Promise<boolean> {

    await this.page.getByRole('button', {
        name: 'Advance Search'
    }).click();

    await this.page.getByRole('combobox').nth(0)
        .selectOption('AssetNumber');
    // await this.page.getByRole('combobox').nth(0)
    //     .selectOption('AssetName');

    await this.page.getByRole('combobox').nth(1)
        .selectOption('Contains');
    // await this.page.getByRole('combobox').nth(1)
    //     .selectOption('Is Not Empty');

    await this.page
        .getByRole('textbox')
        .last()
        .fill(assetNumber);

    await this.page.getByRole('button', {
        name: 'Search Assets'
    }).click();
    await this.page.waitForTimeout(2000); // Wait for 2 seconds to ensure the search results are loaded
    if (await this.page.getByText('No Data Available').isVisible()) {
        console.log(`No data available for asset: ${assetNumber}`);
        return false;
    }

    return true;

}
private async addSelectedAsset() {
    // await this.page.getByLabel('', { exact: true }).check();
    // await this.page.waitForTimeout(5000); // Wait for 1 second to ensure the page is loaded
    await this.page
        .getByRole('row', { name: 'Asset Number_S Asset Name_S' })
        .getByLabel('')
        .check();
    await this.page
        .getByRole('button', {
            name: /Add to List/
        })
        .click();
}
private async returnSelectedAssets() {
    await this.page.getByRole('button', {
        name: 'Return Selected Assets'
    }).click();
    
        await this.page.getByLabel('', { exact: true }).check();
}

}