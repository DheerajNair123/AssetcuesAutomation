import { Page, expect } from '@playwright/test';

export class FieldSettingsPage {
    private async clickNext() {
    await this.page
        .getByRole('button', { name: 'Next' })
        .first()
        .click();
}

    constructor(private page: Page) {}

    async openFieldSettings() {

        await this.page
            .getByRole('link', { name: 'Field Settings' })
            .click();
    }

    async clickAddNew() {

        await this.page
            .getByRole('button', { name: 'Add New' })
            .click();
    }

    async createLongTextField(
        fieldName: string
    ) {

        await this.page
            .getByRole('textbox', {
                name: 'Input Text',
                exact: true
            })
            .fill(fieldName);

        // Entity
        await this.page
            .locator('#mat-select-value-3')
            .click();

        await this.page
            .getByRole('option', {
                name: 'Assets'
            })
            .click();

        // Field Type
        await this.page
            .locator('#mat-select-value-5')
            .click();

        await this.page
            .getByRole('option', {
                name: 'Long Text'
            })
            .click();

        // Category
        await this.page
            .getByText('-- Select --')
            .click();

        await this.page
  .getByRole('option', {
      name: 'Additional Asset Information'
  })
  .click();

        await this.page
            .getByRole('button', {
                name: 'Next',
                exact: true
            })
            .click();
            await this.page
                .getByLabel('EditablecreateContext')
                .getByRole('button', { name: 'Next' })
                .click();
            await this.page
            .getByRole('button', {
                name: 'Submit',
                exact: true
            })
            .click();
    }
}