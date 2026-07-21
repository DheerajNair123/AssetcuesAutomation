import { Page, test, expect } from '@playwright/test';




export class NotFound {
  constructor(private page: Page) {}

    async updateAsNotFound() {
        await this.open();
    await this.page.getByRole('button', { description: 'Update as Not Found', exact: true }).first().click();
  await this.page.locator('#mat-select-value-1').click();
  await this.page.getByRole('option', { name: 'Asset Transferred' }).click();
  await this.page.getByRole('textbox', { name: 'Comment* :' }).click();
  await this.page.getByRole('textbox', { name: 'Comment* :' }).fill('Done');
  await this.page.getByRole('button', { name: 'Confirm' }).click();
    }

 async open() {
    // await this.page.goto('https://uatsuccess.assetcues.com/tagging/underTagging');
    await this.page.locator('svg').nth(3).click();
    await this.page.locator('div').filter({ hasText: 'Tagging' }).nth(3).click();
    await this.page.getByRole('link', { name: 'Assets Under Tagging' }).click();
  } 
    }

