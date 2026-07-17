import {test } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

import { LoginPage } from '../../pages/LoginPage';
import { InitiateTransferPage } from '../../pages/transfers/InitiateTransfer';
import { ViewTransferPage } from '../../pages/transfers/ViewTransferPage';
import { PhysicalTransferPage } from '../../pages/transfers/PhysicalTransfer';
import { GatePassPage } from '../../pages/transfers/GatepassPage';
import { CheckInPage } from '../../pages/transfers/CheckinPage';

test.setTimeout(60000); //600 seconds timeout for the test
// test.setTimeout(6000); //600 seconds timeout for the test

test('Inter-State Transfer End To End', async ({ page }) => {

    const initiateTransfer = new InitiateTransferPage(page);
    const viewTransfer = new ViewTransferPage(page);
    const physicalTransfer = new PhysicalTransferPage(page);
    const gatePass = new GatePassPage(page);
    const checkIn = new CheckInPage(page);

    await page.goto(process.env.BASE_URL!);

    await initiateTransfer.openInitiateTransfer();

    // await initiateTransfer.createInterStateTransfer({
    //     // currentSite: 'DE_02 | Dwarka',
    //     currentSite: 'DE_01 | New Delhi',
    //     reason: 'Inter State Automation',
    //     destinationSite: 'WE_01 | Kolkata',
    //     destinationCostCenter: 'P1_CC_N001 | P1_NI_Research',
    //     transferNumber: '10002',
    //     assetNumbers: ['Trail 21', 'Trial 22', 'Trial 23'],
    // });

//     // const viewTransfer = new ViewTransferPage(page);

// await viewTransfer.open();

// const transferId =
//     await viewTransfer.getLatestTransferByUser('Dheeraj Nair');
// console.log(transferId);

//     await physicalTransfer.initiatePhysicalTransfer(
//         transferId,
//         'Physical transfer remarks'
//     );
    
    // await gatePass.checkOutAssets(['FAR 21/0', 'FAR 22/0', 'FAR 23/0']);

    await checkIn.checkInAssets(
        'WE_01 | Kolkata',
        [  'FAR 22/0', 'FAR 23/0' ],
        'Automation Check In'
    );
});