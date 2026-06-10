import { Page } from '@playwright/test';

export class ProfilesPage {
    constructor(private page: Page) {}

    async openProfiles() {
        await this.page
            .locator('span')
            .filter({ hasText: 'Profiles' })
            .first()
            .click();
    }

    async clickAddNew() {
        await this.page
            .getByRole('button', { name: 'Add New' })
            .click();
    }

    async createProfile(profileName: string) {
        await this.page
            .getByRole('textbox', { name: 'Input Text' })
            .fill(profileName);

        await this.selectDropdownOption(
            '#mat-select-value-7',
            'Company Application User'
        );

        await this.enablePermissionGroup(
            'Masters',
            'Masters'
        )   ;
        await this.enablePermissionGroup(
            'Assets',
            'Assets - LE Application User'
        );
        await this.enablePermissionGroup(
            'Tagging',
            'Tagging - LE Application User'
        );
        await this.enablePermissionGroup(
            'Audit',
            'Audit LE Application User'
        );
        await this.enablePermissionGroup(
            'Allocations',
            'Allocation'
        );
        await this.enablePermissionGroup(
            'Transfers',
            'Transfer'
        );
        await this.enablePermissionGroup(
            'Retirements',
            'Retirement'
        );
        await this.enablePermissionGroup(
            'Gatepass',
            'Gatepass-Check Out'
        );
        await this.enablePermissionGroup(
            'Dashboard and Analytics',
            'Reports - LE Application User'
        );
        

        await this.selectApprovalLevelsIfPresent();
    }

    async clickSubmit() {
        await this.page
            .getByRole('button', { name: 'Submit' })
            .click();
    }

    private async enablePermissionGroup(
    moduleName: string,
    optionName: string
) {
    let row = this.page
        .getByRole('row')
        .filter({ hasText: moduleName });

    await row.getByRole('checkbox').check();

    await this.page.waitForTimeout(1000);

    row = this.page
        .getByRole('row')
        .filter({ hasText: moduleName });

    await row
        .locator('mat-select')
        .click({ force: true });

    await this.page.waitForTimeout(1000);

    await this.page
        .getByRole('option', {
            name: optionName,
            exact: true,
        })
        .click();
}
    private async selectDropdownOption(
        dropdownSelector: string,
        optionName: string
    ) {
        await this.page
            .locator(dropdownSelector)
            .click();

        await this.page.waitForTimeout(1000);

        const option = this.page.getByRole('option', {
            name: optionName,
            exact: true,
        });

        await option.waitFor({
            state: 'visible',
            timeout: 10000,
        });

        await option.click();
    }

    private async selectApprovalLevelsIfPresent() {
        const approvalLevels = this.page
            .getByRole('option')
            .filter({
                hasText:
                    /(Approval|Approve).*Level?\s*\d+/i,
            });

        const count = await approvalLevels.count();

        if (count === 0) {
            return;
        }

        for (let i = 0; i < count; i++) {
            const option = approvalLevels.nth(i);

            if (
                await option
                    .isVisible()
                    .catch(() => false)
            ) {
                await option.click();
            }
        }
    }
}