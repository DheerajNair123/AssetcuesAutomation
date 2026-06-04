import { Page, expect } from '@playwright/test';

export class ConfigurationPage {

    constructor(private page: Page) {}

    async openConfigurations() {
        await this.page
        .locator('mat-icon[data-mat-icon-name="settings"]')
        .hover();

        await this.page
            .getByRole('link', { name: 'Configurations' })
            .click();
    }

    async verifyConfigurationScreenLoaded() {

        await expect(this.page)
            .toHaveURL(/\/settings\/configurations/);
    }
}