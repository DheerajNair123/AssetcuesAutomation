import { test } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

import { LoginPage } from '../../pages/LoginPage';
import { InitiateTransferPage } from '../../pages/transfers/InitiateTransfer';

test('Sub Location Transfer', async ({ page }) => {
    const login = new LoginPage(page);
    const transfer = new InitiateTransferPage(page);

    // await login.login();
    await page.goto(process.env.BASE_URL!);
    await transfer.openInitiateTransfer();

    await transfer.createSubLocationTransfer({
    sourceSite: 'DE_02 | Dwarka',
    sourceSubLocation: 'Dwarka 2',
    reason: 'Sub Location Automation',
    destinationSubLocation: 'Dwarka 3',
    transferNumber: '10003',
});
});