import { Page } from '@playwright/test';

export class SettingsMenuPage {

    constructor(private page: Page) {}

    async openMenu(menuName: string) {

        await this.page
            .locator('mat-icon[data-mat-icon-name="settings"]')
            .hover();

        await this.page
            .getByRole('link', { name: menuName })
            .click();
    }
}