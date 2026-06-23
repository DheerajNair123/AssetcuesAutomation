import { expect } from '@playwright/test';
import { PermissionGroupPage } from '../../PermissionGroup';

export class RetirementsPermissionGroup extends PermissionGroupPage {

    async selectModule() {
        await this.page.waitForTimeout(1000);
         await this.page
            .getByRole('combobox', {
                name: /Module/i
            })
            .click();
    const retirementsOption = this.page.getByRole('option', {
        name: 'Retirements',
        exact: true
    });

        // await retirementsOption.waitFor({
        //     state: 'visible'
        // });

        await retirementsOption.click();
    
        // await this.page
        //     .getByRole('option', {
        //         name: 'Retirements',
        //         exact: true
        //     })
        //     .click();
    }

    async enableAllRetirementsPermissions() {
        await this.page.locator('#mat-mdc-checkbox-1-input').check();
        // await this.page.locator('#mat-mdc-checkbox-2-input').check();
    }

    async createRetirementsPermissionGroup(
        groupName: string
    ) {
        await this.clickAddNew();
        await this.enterPermissionGroupName(groupName);
        await this.selectCompanyApplicationUser();
        await this.selectModule(); // <-- use module method
        await this.enableAllRetirementsPermissions();
        await this.submitPermissionGroup();
    }
}