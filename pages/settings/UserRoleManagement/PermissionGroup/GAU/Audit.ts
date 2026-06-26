import { expect } from '@playwright/test';
import { PermissionGroupPage } from '../../PermissionGroup';

export class AuditPermissionGroup extends PermissionGroupPage {

    async selectModule() {
        await this.page.waitForTimeout(1000);
         await this.page
            .getByRole('combobox', {
                name: /Module/i
            })
            .click();
    const auditOption = this.page.getByRole('option', {
        name: 'Audit',
        exact: true
    });

        // await auditOption.waitFor({
        //     state: 'visible'
        // });

        await auditOption.click();
    
        // await this.page
        //     .getByRole('option', {
        //         name: 'Audit',
        //         exact: true
        //     })
        //     .click();
    }

    async enableAllAuditPermissions() {
        await this.page.locator('#mat-mdc-checkbox-1-input').check();
    }

    async createAuditPermissionGroup(
        groupName: string
    ) {
        await this.clickAddNew();
        await this.enterPermissionGroupName(groupName);
        await this.selectGroupApplicationUser();
        await this.selectModule(); // <-- use module method
        await this.enableAllAuditPermissions();
        await this.submitPermissionGroup();
    }
}