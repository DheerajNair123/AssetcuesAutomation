import { test } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

import { LoginPage } from '../../pages/LoginPage';
import { InitiateTransferPage } from '../../pages/transfers/InitiateTransfer';

test.setTimeout(60000);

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
    currentSite: 'Overseas Office-Singapore_SGP',
    reason: 'Automation',
    destinationSite: '1234567 | Inseas',
    destinationCostCenter: '6320 | Controllers Accounting',
    transferNumber: '10002',
    assetNumbers: [
        'PPEFAR2997/0'
    ]
});
});