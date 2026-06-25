import { test } from '@playwright/test';
import { LoginPage } from '../../pages/AG525/Login';
import { URLS } from '../../pages/AG525/url';
import { Profiles } from '../../pages/AG525/profile';
test.setTimeout(5000000);

test('Verify all URLs with all Profiles', async ({ page }) => {

    const login = new LoginPage(page);

    for (const url of URLS) {

        console.log(`\nTesting URL: ${url}`);
        await page.waitForTimeout(1000);
        for (const profile of Profiles) {

            console.log(`Profile: ${profile}`);

            await login.login(
                'mayur.tadavi@assetcues.com',
                'Assetcues123',
                url
            );

            await login.selectProfile(profile);

            await page.waitForTimeout(1000);

            await login.logout();
            await page.waitForTimeout(1000);
        }
    }
});