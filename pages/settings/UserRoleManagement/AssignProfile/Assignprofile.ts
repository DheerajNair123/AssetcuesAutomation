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
await this.page.getByRole('textbox', { name: 'Search' }).fill('Om Gandhi');
await this.page.keyboard.press('Enter');
await this.page.waitForTimeout(1000);
await expect(
    this.page.getByText('Om Gandhi')
).toBeVisible();

await this.page.getByText('Om Gandhi').click();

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


}
async assignGroupApplicationUserProfile() {
    await this.page.getByText('Dheeraj Nair').nth(2).click();

    await this.page
    .getByRole('button', {
        name: /Group Application User/,
    })
    .click();

    await this.page
        .getByRole('button', { name: '+ Assign Profile' })
        .click();

    // Profile
    await this.page.locator('#mat-select-value-7').click();
    await this.page
        .getByRole('option', {
            name: 'Group Application User Profile',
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
    .filter({ hasText: 'RJ 1 | RJ 1' })
    .click();
    await this.page.waitForTimeout(1000);
    await this.page.locator('.cdk-overlay-backdrop').click();
    await this.page.mouse.click(10, 10);
    // Site
    // await this.page.locator('#mat-select-value-13').click();
    // await this.page
    //     .getByRole('checkbox', { name: 'Select all' })
    //     .check();
    // await this.page.locator('.cdk-overlay-backdrop').click();
        // await this.page.keyboard.press('Escape');
    // Save
    await this.page.getByRole('button', { name: 'Submit' }).click();
}
}
