// import { test } from '@playwright/test';
// import dotenv from 'dotenv';

// dotenv.config();
// import { SettingsMenuPage } from '../../../../pages/SettingsMenuPage';
// import { FieldSettingsPage } from '../../../../pages/Fields/FieldsDrawerRetirements';

// test('Create Secondary Long Text Field', async ({ page }) => {

//     const settingsMenu =
//         new SettingsMenuPage(page);

//     const fieldSettingsPage =
//         new FieldSettingsPage(page);

//     await page.goto(
//         process.env.BASE_URL!
//     );

//     await settingsMenu.openMenu(
//         'Field Settings'
//     );

//     await fieldSettingsPage.clickAddNew();

//     await fieldSettingsPage.createLongTextField(
//         `LTF_${Date.now()}`
//     );
//     await page.waitForTimeout(5000);
// });