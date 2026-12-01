import { test } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

import { LoginPage } from '../../pages/LoginPage';
import { InitiateTransferPage } from '../../pages/transfers/InitiateTransfer';

test.setTimeout(600000);

test('Inter-State Transfer', async ({ page }) => {
    const login = new LoginPage(page);
    const transfer = new InitiateTransferPage(page);

    // await login.login();
    await page.goto(process.env.BASE_URL!);
    await transfer.openInitiateTransfer();

//     await transfer.createInterStateTransfer({
//     currentSite: 'DE_02 | Dwarka',
//     reason: 'Inter State Automation',
//     destinationSite: 'WE_01 | Kolkata',
//     destinationCostCenter: 'P1_CC_N001 | P1_NI_Research',
//     transferNumber: '10001',
// });
await transfer.createInterStateTransfer({
    currentSite: '2400195 | FC - Surat - MH- BTS -IN-GJ',
    reason: 'Automation',
    destinationSite: '2900672 | FC - Nelamangala Grocery_IN-KA',
    destinationCostCenter: '8602 | MY-Real Estate & Workplace - Operations - Facility',
    transferNumber: '10002',
    assetNumbers: [
        'PPEFAR2997/0'
    ]
});
});