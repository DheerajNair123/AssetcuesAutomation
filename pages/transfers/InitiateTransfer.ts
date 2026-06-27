import { Page } from '@playwright/test';

export type InterStateTransferData = {
    currentSite: string;
    reason: string;
    destinationSite: string;
    destinationCostCenter: string;
    transferNumber: string;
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
    await this.page.waitForTimeout(1000);
    await this.page.locator('#mat-select-value-1').click();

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
    await this.selectTransferType('Inter-State Transfer');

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

    await this.page.locator('#mat-select-value-7').click();
    await this.page.getByRole('option', {
        name: data.destinationCostCenter,
    }).click();

    await this.submitTransfer(data.transferNumber);
}

    // =========================
    // Intra-State Transfer
    // =========================

    async createIntraStateTransfer(data: IntraStateTransferData) {
    await this.page.waitForTimeout(1000);
    await this.selectTransferType('Intra-State Transfer');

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

    private async submitTransfer(transferNumber: string) {
    await this.page.getByRole('textbox', {
        name: 'Enter Transfer Num CUST',
    }).fill(transferNumber);

    await this.page.getByRole('button', {
        name: 'Next: Select Assets',
    }).click();

    await this.searchAndSelectAssets();

    await this.page.getByRole('button', {
        name: 'Next: Review & Submit',
    }).click();

    await this.page.getByRole('button', {
        name: 'Submit Transfer Request',
    }).click();
}
    private async searchAndSelectAssets() {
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

        await this.page.locator('#mat-mdc-checkbox-2-input').check();
        await this.page.locator('#mat-mdc-checkbox-3-input').check();
        await this.page.locator('#mat-mdc-checkbox-4-input').check();

        await this.page
            .getByRole('button', {
                name: 'Add to List (3)',
            })
            .click();
    }
}