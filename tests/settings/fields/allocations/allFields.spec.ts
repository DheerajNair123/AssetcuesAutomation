import { test } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();
import { SettingsMenuPage } from '../../../../pages/settings/SettingsMenuPage';
import { FieldSettingsPage } from '../../../../pages/settings/Fields/FieldsDrawerAllocations';

test.setTimeout(120000);

test('Create All Fields', async ({ page }) => {


    const settingsMenu =
        new SettingsMenuPage(page);

    const fieldSettingsPage =
        new FieldSettingsPage(page);

    await page.goto(
        process.env.BASE_URL!
    );

    await settingsMenu.openMenu(
        'Field Settings'
    );

    await fieldSettingsPage.clickAddNew();
    
await fieldSettingsPage.createField(
    `LTF_${Date.now()}`,
    'Long Text'
);
await page.waitForTimeout(5000);
await fieldSettingsPage.clickAddNew();
await fieldSettingsPage.createField(
    `STF_${Date.now()}`,
    'Short Text'
);
await page.waitForTimeout(500);
await fieldSettingsPage.clickAddNew();
await fieldSettingsPage.createField(
    `DTF_${Date.now()}`,
    'Date'
);
await page.waitForTimeout(500);
await fieldSettingsPage.clickAddNew();
await fieldSettingsPage.createField(
    `NUM_${Date.now()}`,
    'Number'
);
await page.waitForTimeout(500);
await fieldSettingsPage.clickAddNew();
await fieldSettingsPage.createField(
    `DEC_${Date.now()}`,
    'Decimal'
);
await page.waitForTimeout(500);
await fieldSettingsPage.clickAddNew();
await fieldSettingsPage.createField(
    `SL_${Date.now()}`,
    'Select List'
);
    await page.waitForTimeout(5000);
});