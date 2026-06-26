import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/AG525/Login';
import { URLS } from '../../pages/AG525/url';
import { Profiles } from '../../pages/AG525/profile';

const EMAIL = 'mayur.tadavi@assetcues.com';
const PASSWORD = 'Assetcues123';

test.setTimeout(5000000);

// Only tests in this file will run in parallel
test.describe.configure({ mode: 'parallel' });

test.describe('AG525 - Verify all URLs with all Profiles', () => {
    for (const url of URLS) {
        test(`Verify ${url}`, async ({ page }) => {
            const login = new LoginPage(page);

            console.log(`\n========== Testing URL: ${url} ==========`);

            for (const profile of Profiles) {
                console.log(`Profile: ${profile}`);

                await login.login(
                    EMAIL,
                    PASSWORD,
                    url
                );

                await login.selectProfile(profile);

                // Verify that the redirected page contains the expected path
                await expect(page).toHaveURL(new RegExp(url));

                await page.waitForTimeout(1000);

                await login.logout();

                await page.waitForTimeout(1000);
            }
        });
    }
});

//  npx playwright test tests/ticket/AG525parallel.spec.ts --headed --workers=4              