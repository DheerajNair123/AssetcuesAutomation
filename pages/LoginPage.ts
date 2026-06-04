import { Page } from '@playwright/test';
import { CommonPage } from './CommonPage';
export class LoginPage {

  constructor(private page: Page) {}

  async login(email: string, password: string) {

    await this.page.goto(
       `${process.env.BASE_URL}/sign-in?redirectURL=%2F`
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
    exact: true
  })
  .click();
    const commonPage = new CommonPage(this.page);

    await commonPage.handleContinuePopup();
  }
}