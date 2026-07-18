import { test } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

import { LoginPage } from '../../pages/LoginPage';
import { AllocatePage } from '../../pages/allocation/Allocate';

test.setTimeout(30000); //600 seconds timeout for the test

test('Allocate Assets', async ({ page }) => {
    const login = new LoginPage(page);
    const allocate = new AllocatePage(page);

    // await login.login();
    await page.goto(process.env.BASE_URL!);
    await allocate.allocateAssets(['FAR 9/0', 'FAR 10/0'],'Dheeraj');


});