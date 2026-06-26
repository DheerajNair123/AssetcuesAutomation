import { expect, Page } from '@playwright/test';

export class AssignProfile {
    constructor(private page: Page) {}

async assignLESuperAdminProfile() {
    // await this.page.getByText('Dheeraj Nair').nth(2).click();
await this.page
    .locator('.mat-icon.notranslate.icon-size-4 > svg')
    .first()
    .click();
await this.page.waitForTimeout(1000);
await this.page.getByRole('textbox', { name: 'Search' }).fill('Dheeraj Nair');
await this.page.keyboard.press('Enter');
await this.page.waitForTimeout(1000);
await expect(
    this.page.getByText('Dheeraj Nair').nth(2)
).toBeVisible();

await this.page.getByText('Dheeraj Nair').nth(2).click();

    await this.page
    .getByRole('button', {
        name: /Company Super Admin/,
    })
    .click();

    await this.page
        .getByRole('button', { name: 'Assign Company' })
        .click();

    // Profile


    // Legal Entity
    await this.page.getByRole('checkbox', { name: 'mum | bandra' }).check();;
    // await this.page.locator('.cdk-overlay-backdrop').click();

    // Entity

    // Site
    // await this.page.locator('.cdk-overlay-backdrop').click();
    // await this.page.waitForTimeout(1000);
    // Save
    await this.page.getByRole('button', { name: 'Submit' }).click();


}}