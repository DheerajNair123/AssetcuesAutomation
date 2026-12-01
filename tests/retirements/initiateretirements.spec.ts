import { test } from '@playwright/test';
import { InitiateRetirementPage } from '../../pages/retirements/InitiateRetirement';

import { LoginPage } from '../../pages/LoginPage';
test.setTimeout(60000);

test('Create Retirement Request', async ({ page }) => {
    const login = new LoginPage(page);
    const retirement = new InitiateRetirementPage(page);
    await page.goto(process.env.BASE_URL!);
    await retirement.openInitiateRetirement();

    await retirement.createSaleRetirement({
        site: 'Inseas',
        retirementType: 'Sale',
        comment: 'This is a test for automation',
        retirementTo: 'Employee',
        employeeName: '001',
        actualSaleValue: '10004',
    });
});