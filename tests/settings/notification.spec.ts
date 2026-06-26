import { test } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();
test.setTimeout(120000);
import { LoginPage } from '../../pages/LoginPage';
import { NotificationPage } from '../../pages/settings/NotificationPage';
import { SettingsMenuPage } from '../../pages//settings/SettingsMenuPage';

test.describe('Notification Settings', () => {
    test('Enable Notification', async ({ page }) => {
        // Login
        const settingsMenu =
            new SettingsMenuPage(page);
        await page.goto(
            process.env.BASE_URL!
        );
        await settingsMenu.openMenu('Notification');
        // Open Notifications
        const notificationPage = new NotificationPage(page);

        // await notificationPage.openNotificationSettings();

        // Enable Forgot Password notification
        // await notificationPage.enableForgotPasswordNotification();
        // await notificationPage.enableTagOrderCancelledNotification();
        // Enable all notifications
        // await notificationPage.enableAllNotifications();
        await notificationPage.enableAllNotificationsScheduled();
    });
});