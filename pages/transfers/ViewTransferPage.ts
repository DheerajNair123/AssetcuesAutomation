import { expect, Page } from '@playwright/test';

export class ViewTransferPage {
    constructor(private page: Page) {}

    async open() {
        await this.page
            .locator('div')
            .filter({ hasText: 'Transfers' })
            .nth(3)
            .click();

        await this.page
            .getByRole('link', { name: 'View Transfer Status' })
            .nth(0)
            .click();

        await this.page.waitForTimeout(1000); // Wait for 1 second to ensure the page is loaded
        // await expect(this.page.locator('table')).toBeVisible();
    }

    async getLatestTransferId(): Promise<string> {
        const transferId = await this.page
            .locator('tbody tr')
            .first()
            .locator('td')
            .first()
            .textContent();

        return transferId?.trim() ?? '';
    }

    // async getLatestTransferByUser(user: string): Promise<string> {
    //     await this.page.waitForTimeout(3000); // Wait for 1 second to ensure the page is loaded
    //     const rows = this.page.locator('tbody tr');

    //     const rowCount = await rows.count();

    //     for (let i = 0; i < rowCount; i++) {
    //         const row = rows.nth(i);

    //         const initiatedBy = (
    //             await row.locator('td').nth(7).textContent()
    //         )?.trim();

    //         if (initiatedBy === user) {
    //             return (
    //                 await row.locator('td').first().textContent()
    //             )!.trim();
    //         }
    //     }

    //     throw new Error(`Transfer initiated by '${user}' was not found.`);
    // }
async getLatestTransferByUser(user: string): Promise<string> {
    await this.page.locator('tbody tr').first().waitFor();
    await this.page.waitForTimeout(5000);
    const rows = this.page.locator('tbody tr');

    let latestTransferId = '';
    let latestSequence = -1;
    await this.page.waitForTimeout(2000);
    for (let i = 0; i < await rows.count(); i++) {
        const row = rows.nth(i);

        const cells  = row.locator('td');

        // Skip spacer/empty rows
        if (await cells.count() < 8) {
            continue;
        }

        const initiatedBy = (await cells.nth(7).textContent())?.trim();

        if (initiatedBy !== user) {
            continue;
        }

        const transferId = (await cells.first().textContent())?.trim() ?? '';

        const [, date, seq] = transferId.split('_');
        const value = Number(`${date}${seq.padStart(4, '0')}`);

        if (value > latestSequence) {
            latestSequence = value;
            latestTransferId = transferId;
        }
    }

    if (!latestTransferId) {
        throw new Error(`No transfer found for '${user}'.`);
    }

    return latestTransferId;
}
}