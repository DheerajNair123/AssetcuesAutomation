
import { test } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

import { LoginPage } from '../../pages/LoginPage';
import { InitiateTransferPage } from '../../pages/transfers/InitiateTransfer';

test.setTimeout(300000);

test('Create Inter-State Transfer', async ({ page }) => {
    const login = new LoginPage(page);
    const transfer = new InitiateTransferPage(page);

    await page.goto(process.env.BASE_URL!);
    // await login.selectProfile(
    //     process.env.APP_PROFILE!
    // );

    await transfer.openInitiateTransfer();

    await transfer.createInterStateTransfer();
});
