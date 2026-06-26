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

    async createProfile(
        profileName: string,
        approvalLevel?: string
    ) :Promise<boolean>{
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
        );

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

        if (approvalLevel) {
            const selected =
            await this.selectApprovalLevel(
                approvalLevel
            );

            return selected;
        }
        return true;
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

        const option = this.page.getByRole(
            'option',
            {
                name: optionName,
                exact: true,
            }
        );

        await option.waitFor({
            state: 'visible',
            timeout: 10000,
        });

        await option.click();
    }

    async getAvailableApprovalLevels(): Promise<
        string[]
    > {
        const approvalDropdown = this.page
            .getByText(
                '-- Select Permission Group --'
            )
            .last();

        if (
            !(await approvalDropdown
                .isVisible()
                .catch(() => false))
        ) {
            return [];
        }

        await approvalDropdown.click();

        await this.page.waitForTimeout(1000);

        const levels = await this.page
            .getByRole('option')
            .allTextContents();

        await this.page.keyboard.press('Escape');

        console.log('All options:', levels);

return levels.filter(level =>
    /Approval|Approve/i.test(level)
);
    }

    private async selectApprovalLevel(
    approvalLevel: string
): Promise<boolean> {

    const option = this.page.getByRole('option', {
        name: approvalLevel,
        exact: true,
    });

    const count = await option.count();

    if (count === 0) {
        console.log(
            `${approvalLevel} not available`
        );
        return false;
    }

    await option.click();

    console.log(
        `Selected ${approvalLevel}`
    );

    return true;
}
}