import { Page } from '@playwright/test';

export class DashboardPage {

  constructor(private page: Page) {}

  async selectProfile() {
    
    const continueButton = this.page.getByRole('button', {
      name: 'Continue'
    });

    if (await continueButton.isVisible().catch(() => false)) {
      await continueButton.click();
    }

    await this.page
      .getByText('Group Super Admin Profile')
      .click();

    await this.page
      .getByRole('button', { name: 'Submit' })
      .click();
 
  }
}