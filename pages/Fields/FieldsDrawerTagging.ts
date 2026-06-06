import { expect, Page } from '@playwright/test';

export type FieldType =
    | 'Date'
    | 'Short Text'
    | 'Long Text'
    | 'Decimal'
    | 'Select List'
    | 'Number';

export class FieldSettingsPage {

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

    async createField(
        fieldName: string,
        fieldType: FieldType
    ) {

        await this.page
            .getByRole('textbox', {
                name: 'Input Text',
                exact: true
            })
            .fill(fieldName);
        // Entity
        // Skip module selection entirely
console.log(
  await this.page.locator('#mat-select-value-3').isVisible()
);
 await this.page.locator('#mat-select-value-3').click();

const taggingOption = this.page.getByRole('option', {
  name: 'Tagging',
  exact: true
});

await taggingOption.waitFor({ state: 'visible' });

await taggingOption.click();
        // await this.page
        //   .locator('.mat-mdc-select-arrow.ng-tns-c2643520907-70 > svg')
        //   .click();
        // await this.page
        //     .getByRole('option', {
        //         name: 'Tagging'
        //     })
        //     .click();
    
        // Field Type
        await this.page
            .locator('#mat-select-value-5')
            .click();
        await this.page.waitForTimeout(500);
        await this.page
            .getByRole('option', {
                name: fieldType
            })
            .click();
        await this.page.waitForTimeout(700);
        // Step 1
        await this.page
            .getByRole('button', {
                name: 'Next',
                exact: true
            })
            .click();
        await this.page.waitForTimeout(700);
        // Step 2
        await this.page
            .getByLabel('EditablecreateContext')
            .getByRole('button', {
                name: 'Next'
            })
            .click();

        // Submit
        // await this.page
        //     .getByRole('button', {
        //         name: 'Submit',
        //         exact: true
        //     })
        //     .click();

        const submitBtn = this.page.getByRole('button', {
    name: 'Submit',
    exact: true
});

await expect(submitBtn).toBeVisible();
await expect(submitBtn).toBeEnabled();

await submitBtn.scrollIntoViewIfNeeded();

await submitBtn.click({
    trial: true
});

await submitBtn.click();


        await this.page.waitForTimeout(500);    
        await this.page.getByRole('button', { name: 'Close' }).click();
    }
}