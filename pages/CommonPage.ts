import { Page } from '@playwright/test';

export class CommonPage {

    constructor(private page: Page) {}

    async handleContinuePopup() {

        const continueButton = this.page.getByRole('button', {
            name: 'Continue'
        });

        try {

            await continueButton.waitFor({
                state: 'visible',
                timeout: 3000
            });

            await continueButton.click();

            console.log('Active session popup handled');

        } catch {

            console.log('No Continue popup found');

        }
    }
}