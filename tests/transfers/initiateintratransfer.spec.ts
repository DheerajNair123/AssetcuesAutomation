import { test } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

import { LoginPage } from '../../pages/LoginPage';
import { InitiateTransferPage } from '../../pages/transfers/InitiateTransfer';

test('Intra-State Transfer', async ({ page }) => {
    const login = new LoginPage(page);
    const transfer = new InitiateTransferPage(page);

    await page.goto(process.env.BASE_URL!);

    await transfer.openInitiateTransfer();

    await transfer.createIntraStateTransfer({
    currentSite: 'DE_02 | Dwarka',
    reason: 'Intra State Automation',
    destinationSite: 'DE_01 | New Delhi',
    transferNumber: '10002',
      // destination: 'P1_CC_N002 | Finance', // Change to your actual option
   
});  // destination: 'P1_CC_N002 | Finance', // Change to your actual option
     
});