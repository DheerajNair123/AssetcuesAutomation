import { Page } from '@playwright/test';

// export type InterStateTransferData = {
//     currentSite: string;
//     reason: string;
//     destinationSite: string;
//     destinationCostCenter: string;
//     transferNumber: string;
// };

export type InterStateTransferData = {
    currentSite: string;
    reason: string;
    destinationSite: string;
    destinationCostCenter: string;
    transferNumber: string;
    assetNumbers: string[];
};

export type IntraStateTransferData = {
    currentSite: string;
    reason: string;
    destinationSite: string;
    destinationCostCenter?: string;
    transferNumber: string;
};

export type SubLocationTransferData = {
    sourceSite: string;
    sourceSubLocation: string;
    reason: string;
    destinationSubLocation: string;
    transferNumber: string;
};
export class InitiateTransferPage {

    constructor(private page: Page) {}
    
    private async selectTransferType(type: string) {
    await this.page.waitForTimeout(2000);
    // await this.page.locator('#mat-select-value-7').click();

    await this.page
        .getByRole('option', { name: type })
        .click();
    }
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

    // =========================
    // Inter-State Transfer
    // =========================

    async createInterStateTransfer(data: InterStateTransferData) {
    await this.page.waitForTimeout(1000);
    // await this.selectTransferType('Inter Location Transfer');

    await this.page.locator('#mat-select-value-1').click();
    await this.page.getByRole('option', {
        name: data.currentSite,
    }).click();

    await this.page.locator('#mat-select-value-3').click();
    await this.page.getByRole('option', {
        name: data.destinationSite,
    }).click();

    await this.page.getByRole('textbox', {
        name: 'Describe the reason or',
    }).fill(data.reason);

    await this.page.getByRole('button', {
        name: 'Next: Additional Information',
    }).click();

    // await this.page.locator('#mat-select-value-3').click();
    // await this.page.getByRole('option', {
    //     name: data.destinationSite,
    // }).click();

    // await this.page.locator('#mat-select-value-7').click();
    // await this.page.getByRole('option', {
    //     name: data.destinationCostCenter,
    // }).click();

    await this.submitTransfer(data.transferNumber, data.assetNumbers);
}

    // =========================
    // Intra-State Transfer
    // =========================

    async createIntraStateTransfer(data: IntraStateTransferData) {
    await this.page.waitForTimeout(1000);
    // await this.selectTransferType('Intra-State Transfer');

    await this.page.locator('#mat-select-value-3').click();
    await this.page.getByRole('option', {
        name: data.currentSite,
    }).click();

    await this.page.getByRole('textbox', {
        name: 'Describe the reason or',
    }).fill(data.reason);

    await this.page.getByRole('button', {
        name: 'Next: Additional Information',
    }).click();

    await this.page.locator('#mat-select-value-5').click();
    await this.page.getByRole('option', {
        name: data.destinationSite,
    }).click();

    if (data.destinationCostCenter) {
        await this.page.locator('#mat-select-value-7').click();

        await this.page.getByRole('option', {
            name: data.destinationCostCenter,
        }).click();
    }

    await this.submitTransfer(data.transferNumber);
}
    // =========================
    // Sub Location Transfer
    // =========================

   async createSubLocationTransfer(data: SubLocationTransferData) {
    await this.page.waitForTimeout(1000); // Wait for 1 seconds to ensure the page is fully loaded
    await this.selectTransferType('Sub Location Transfer');

    await this.page.locator('#mat-select-value-5').click();
    await this.page.getByRole('option', {
        name: data.sourceSite,
    }).click();

    await this.page.locator('#mat-select-value-3').click();
    await this.page.getByRole('option', {
        name: data.sourceSubLocation,
    }).click();

    await this.page.getByRole('textbox', {
        name: 'Describe the reason or',
    }).fill(data.reason);

    await this.page.getByRole('button', {
        name: 'Next: Additional Information',
    }).click();

    await this.page.locator('#mat-select-value-7').click();
    await this.page.getByRole('option', {
        name: data.destinationSubLocation,
    }).click();

    await this.submitTransfer(data.transferNumber);
}

    // =========================
    // Common Steps
    // =========================

    private async submitTransfer(transferNumber: string, assetNumbers: string[] = []) {
    // await this.page.getByRole('textbox', {
    //     name: 'Enter Transfer Num CUST',
    // }).fill(transferNumber);

    // await this.page.getByRole('textbox', {
    //     name: 'Enter TEST DK',
    // }).fill('1');


    await this.page.getByRole('button', {
        name: 'Next: Select Assets',
    }).click();

    // await this.searchAndSelectAssets(assetNumbers);
    await this.searchAndSelectAssets1();

    await this.page.getByRole('button', {
        name: 'Next: Review & Submit',
    }).click();

    await this.page.getByRole('button', {
        name: 'Submit Transfer Request',
    }).click();
}
    private async searchAsset(assetNumber: string) {

    await this.page.getByRole('button', {
        name: 'Advance Search'
    }).click();

    await this.page.getByRole('combobox').nth(0)
        .selectOption('AssetNumber');
    // await this.page.getByRole('combobox').nth(0)
    //     .selectOption('AssetName');

    await this.page.getByRole('combobox').nth(1)
        .selectOption('Equals');
    // await this.page.getByRole('combobox').nth(1)
    //     .selectOption('Contains');

    await this.page
        .getByRole('textbox')
        .last()
        .fill(assetNumber);

    await this.page.getByRole('button', {
        name: 'Search Assets'
    }).click();
}
    private async searchAsset1() {

    await this.page.getByRole('button', {
        name: 'Advance Search'
    }).click();

    await this.page.getByRole('combobox').nth(0)
        .selectOption('AssetNumber');
    // await this.page.getByRole('combobox').nth(0)
    //     .selectOption('AssetName');

    await this.page.getByRole('combobox').nth(1)
        .selectOption('Is Not Empty');
    // await this.page.getByRole('combobox').nth(1)
    //     .selectOption('Contains');

    // await this.page
    //     .getByRole('textbox')
    //     .last()
    //     .fill(assetNumber);

    await this.page.getByRole('button', {
        name: 'Search Assets'
    }).click();
    await this.page.waitForTimeout(5000); // Wait for 1 second to ensure the search results are loaded
}
private async selectReturnedAsset() {
    await this.page.waitForTimeout(2000); // Wait for 1 second to ensure the search results are loaded
    // await this.page
    //     .locator('tbody input[type="checkbox"]')
    //     .nth(1)
    //     .check();
    // await this.page.locator('#mat-mdc-checkbox-3-input').check();
// await this.page.getByLabel('', { exact: true }).check();
await this.page.getByRole('checkbox', { name: 'Select all visible assets' }).check();

}

private async addPagination(){

    await this.page.getByText('50 arrow_drop_down').waitFor({
        state: 'visible',
        timeout: 60000
    });

    await this.page.getByText('50 arrow_drop_down').click();

    await this.page.getByText('500', {
        exact: true
    }).click();
    await this.page.waitForTimeout(20000); // Wait for 1 second to ensure the pagination is applied
//     const pageSize = this.page.getByText('50 arrow_drop_down');

//     // Wait only until pagination is available
//     await pageSize.waitFor({
//         state: 'visible',
//         timeout: 60000000
//     });

//     await pageSize.click();

//     await this.page.getByText('500', {
//         exact: true
//     }).click();
}
private async addSelectedAsset() {

    await this.page
        .getByRole('button', {
            name: /Add to List/
        })
        .click();
}
private async clearSearch() {

    await this.page
        .getByRole('button', {
            name: 'Clear Filters'
        })
        .click();
}
    private async searchAndSelectAssets(assetNumbers: string[]) {

    for (const asset of assetNumbers) {

        await this.searchAsset(asset);

        await this.selectReturnedAsset();

        await this.addSelectedAsset();

        await this.clearSearch();
    }
    }
    private async searchAndSelectAssets1() {
    await this.searchAsset1();

    await this.addPagination();
for (let i = 0; i < 2; i++) {
    await this.selectReturnedAsset();

    await this.addSelectedAsset();
}
}
        
}
