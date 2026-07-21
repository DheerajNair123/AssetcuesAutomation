import { test } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

import { LoginPage } from '../../pages/LoginPage';
import { NotFound } from '../../pages/tagging/NotFound';

test.setTimeout(30000);

for (let i = 0; i < 50; i++) {
    test(`Not Found ${i + 1}`, async ({ page }) => {
        const login = new LoginPage(page);
        const notFound = new NotFound(page);

        await page.goto(process.env.BASE_URL!);
        await notFound.updateAsNotFound();
    });
}