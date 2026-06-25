import { Page } from '@playwright/test';
import { CommonPage } from '../CommonPage';

export class LoginPage {
    constructor(private page: Page) {}

    async login(
        email: string,
        password: string,
        redirectUrl: string = '/'
    ) {
        await this.page.goto(
            `https://integration-dev6assetcues.tracknmanage.com/sign-in?redirectURL=${encodeURIComponent(
                redirectUrl
            )}`
        );

        await this.page
            .getByRole('textbox', { name: 'Enter Email' })
            .fill(email);

        await this.page
            .getByRole('textbox', { name: 'Enter Password' })
            .fill(password);

        await this.page
            .getByRole('button', {
                name: 'Log in',
                exact: true,
            })
            .click();

        const commonPage = new CommonPage(this.page);
        await commonPage.handleContinuePopup();
    }

    async selectProfile(profileName: string) {
        await this.page.getByText(profileName, { exact: true }).click();

        await this.page.getByRole('button', { name: 'Submit' }).click();

        await this.page.waitForTimeout(1000);
    }
    async logout() {
    await this.page.locator('.mat-icon.notranslate.w-7 > svg > path').click();
  await this.page.getByRole('menuitem', { name: 'Sign out' }).click();

        await this.page.waitForTimeout(1000);
    // await this.page.getByText('Sign Out').click();

    // await this.page.waitForURL(/sign-in/);
}
}