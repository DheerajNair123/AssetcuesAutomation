import { expect, Page } from '@playwright/test';

export class AssignProfile {
    constructor(private page: Page) {}

async assignLEApplicationUserProfile() {
    // await this.page.getByText('Dheeraj Nair').nth(1).click();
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
        name: /Company Application User/,
    })
    .click();

    await this.page
        .getByRole('button', { name: '+ Assign Profile' })
        .click();

    // Profile
    await this.page.locator('#mat-select-value-7').click();
    await this.page
        .getByRole('option', {
            name: 'LE Application User Profile',
            exact: true,
        })
        .click();

    // Legal Entity
    await this.page.locator('#mat-select-value-9').click();
    await this.page
        .getByRole('checkbox', { name: 'Select all' })
        .check();
    await this.page.locator('.cdk-overlay-backdrop').click();

    // Entity
    await this.page.locator('#mat-select-value-11').click();
    await this.page.locator('[role="option"]')
    .filter({ hasText: '6666 | North Entity 1' })
    .click();
    await this.page.waitForTimeout(1000);

    // Site
    await this.page.locator('#mat-select-value-13').click();
    await this.page
        .getByRole('checkbox', { name: 'Select all' })
        .check();
    // await this.page.locator('.cdk-overlay-backdrop').click();
        await this.page.keyboard.press('Escape');
    // Save
    await this.page.getByRole('button', { name: 'Submit' }).click();
}
}