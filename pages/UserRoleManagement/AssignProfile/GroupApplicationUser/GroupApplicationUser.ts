import { Page, expect } from '@playwright/test';

export class AssignProfile {
    constructor(private page: Page) {}
    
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
}}