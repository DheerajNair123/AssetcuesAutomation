import { Page } from '@playwright/test';

export class DashboardPage {

  constructor(private page: Page) {}

  async selectProfile() {

    await this.page
      .getByRole('button', { name: 'Continue' })
      .click();

    await this.page
      .getByText('Group Super Admin Profile')
      .click();

    await this.page
      .getByRole('button', { name: 'Submit' })
      .click();
  }
}