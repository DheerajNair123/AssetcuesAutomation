import { expect } from '@playwright/test';
import { PermissionGroupPage } from '../../PermissionGroup';

export class TaggingPermissionGroup extends PermissionGroupPage {

    async selectModule() {
        await this.page.waitForTimeout(1000);
         await this.page
            .getByRole('combobox', {
                name: /Module/i
            })
            .click();
    const taggingOption = this.page.getByRole('option', {
        name: 'Tagging',
        exact: true
    });

        // await taggingOption.waitFor({
        //     state: 'visible'
        // });

        await taggingOption.click();
    
        // await this.page
        //     .getByRole('option', {
        //         name: 'Tagging',
        //         exact: true
        //     })
        //     .click();
    }

    async enableAllTaggingPermissions() {
        await this.page.locator('#mat-mdc-checkbox-1-input').check();
    }

    async createTaggingPermissionGroup(
        groupName: string
    ) {
        await this.clickAddNew();
        await this.enterPermissionGroupName(groupName);
        await this.selectGroupApplicationUser();
        await this.selectModule(); // <-- use module method
        await this.enableAllTaggingPermissions();
        await this.submitPermissionGroup();
    }
}