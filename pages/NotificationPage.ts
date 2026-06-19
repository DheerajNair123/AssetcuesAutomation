import { expect, Page } from '@playwright/test';

import {SettingsMenuPage } from '../pages/SettingsMenuPage';

export class NotificationPage {
    constructor(private page: Page) {}

    async openNotificationSettings() {
        const settingsMenu = new SettingsMenuPage(this.page);
        await settingsMenu.openMenu('Notifications');
    }
async enableForgotPasswordNotification() {
        const toggle = this.page
            .getByRole('row', { name: /Forgot password/i })
            .getByRole('switch');

        if ((await toggle.getAttribute('aria-checked')) === 'false') {
            await toggle.click();
        }
    }
    async enableTagOrderCancelledNotification() {
        const toggle = this.page
            .getByRole('row', { name: /Tag Order Cancelled/i })
            .getByRole('switch');

        if ((await toggle.getAttribute('aria-checked')) === 'false') {
            await toggle.click();
        }
    }
    async enableAllNotifications() {
        await this.page.waitForLoadState('networkidle');
await this.page.waitForTimeout(3000);
        const toggles = this.page.locator('button[role="switch"]');

    const count = await toggles.count();
console.log(`Found ${count} notification toggles.`);
console.log(
    'Rows:',
    await this.page.getByRole('row').count()
);
    for (let i = 0; i < count; i++) {
        const toggle = toggles.nth(i);

        await toggle.scrollIntoViewIfNeeded();

        const state = await toggle.getAttribute('aria-checked');

        if (state === 'false') {
            await toggle.click({ force: true });

            await expect(toggle).toHaveAttribute(
                'aria-checked',
                'true'
            );
        }
    }
}
    async enableAllNotificationsScheduled() {
    await this.page.getByText('Scheduled Based').click();

    await this.page.waitForTimeout(2000);

    while (true) {
        const enabledSwitches = this.page.locator(
            '[role="switch"][aria-checked="true"]'
        );

        const count = await enabledSwitches.count();

        if (count === 0) {
            break;
        }

        await enabledSwitches.first().click();

        await this.page.waitForTimeout(1000);
    }
}
    }

