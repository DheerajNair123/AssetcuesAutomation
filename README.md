# DeepWiki Q&A with Code Context for Repository: DheerajNair123/AssetcuesAutomation
## Q1
A Proper Readme for All these things
### Answer
Based on the codebase context, you're asking for a comprehensive README for the AssetcuesAutomation repository - a Playwright test automation framework for the Assetcues platform. AssetcuesAutomation:1-83 

# AssetcuesAutomation

A Playwright-based test automation framework for the Assetcues platform, providing comprehensive test coverage for User Role Management, Transfer operations, and other core business functionalities.

## Overview

This framework uses the Page Object Model (POM) design pattern to separate page structure from test logic, enabling maintainable and scalable automated testing. AssetcuesAutomation:1-20  The framework supports parallel test execution and uses global authentication to minimize login overhead. AssetcuesAutomation:73-81 

## Key Features

- **User Role Management Testing**: Automated tests for creating Profiles with varying approval levels (1-10) for both GAU and LEAU categories AssetcuesAutomation:1-28 
- **Transfer Module Testing**: Comprehensive coverage of Inter-state, Intra-state, Sub-location, and Physical transfer operations
- **Permission Group Testing**: Validation of hierarchical permission structures
- **Authentication Management**: Global setup with storage state persistence for efficient test execution

## Project Structure

```
AssetcuesAutomation/
├── pages/                          # Page Object Models
│   ├── settings/                   # Settings-related POMs
│   │   ├── UserRoleManagement/
│   │   │   ├── Profiles/
│   │   │   │   ├── GAU/           # Group Application User profiles
│   │   │   │   └── LEAU/          # Legal Entity Application User profiles
│   │   │   └── PermissionGroup/
│   ├── transfers/                  # Transfer operation POMs
│   └── CommonPage.ts              # Shared page functionality
├── tests/                          # Test specifications
│   ├── settings/                   # Settings module tests
│   ├── transfers/                  # Transfer module tests
│   ├── auth.setup.ts              # Global authentication setup
│   └── playwright/.auth/          # Authentication storage state
├── .env                           # Environment configuration
└── package.json                   # Dependencies and scripts
```

## Prerequisites

- Node.js and npm
- Playwright framework
- Environment variables configured in `.env` file:
  - `BASE_URL`: Application base URL
  - `APP_USERNAME`: Test user username
  - `APP_PASSWORD`: Test user password

## Configuration

The framework uses environment variables for configuration. Ensure your `.env` file contains:

```env
BASE_URL=https://your-app-url.com
APP_USERNAME=your-test-username
APP_PASSWORD=your-test-password
```

## Running Tests

### Authentication Setup

The framework uses a global authentication setup that creates a storage state file to bypass login UI in subsequent tests: AssetcuesAutomation:7-81 

```bash
npx playwright test auth.setup.ts
```

### Running Specific Test Suites

**Profile Tests (GAU & LEAU Approval Levels):**
```bash
# Run all GAU approval level tests
npx playwright test tests/settings/userRoleManagement/Profiles/GAU/

# Run all LEAU approval level tests  
npx playwright test tests/settings/userRoleManagement/Profiles/LEAU/
```

**Transfer Tests:**
```bash
# Run transfer module tests
npx playwright test tests/transfers/
```

### Parallel Execution

The framework supports parallel execution. Each approval level test is isolated in its own file to enable distribution across multiple workers without resource contention. AssetcuesAutomation:32-36 

## Testing Approach

### Page Object Model

The framework implements the POM pattern with page classes encapsulating UI interactions:

- `SettingsMenuPage`: Handles settings menu navigation AssetcuesAutomation:6-20 
- `ProfilesPage`: Manages profile creation and management
- `PhysicalTransferPage`: Handles physical transfer operations AssetcuesAutomation:3-47 

### Conditional Test Execution

Tests include conditional skip logic for environments where certain features may not be available. For example, if an approval level is not configured in the backend, the test is marked as "Skipped" rather than "Failed": AssetcuesAutomation:38-43 

### Timeout Configuration

Due to the complexity of certain forms (like Profile creation), specific tests use increased timeouts (120,000ms): AssetcuesAutomation:9-9 

## Domain Concepts

### User Role Management (URM)
- **GAU**: Group Application User - access category for group-level roles
- **LEAU**: Legal Entity Application User - access category for legal entity roles
- **Profile**: Bundles multiple Permission Groups for user assignment
- **Permission Group**: Collection of specific rights (Create, Edit, View, Delete) for modules

### Transfer Operations
- **Inter-State Transfer**: Moving assets between sites in different states
- **Intra-State Transfer**: Moving assets between sites within the same state
- **Sub Location Transfer**: Moving assets between sub-locations within the same site
- **Physical Transfer**: Confirming physical movement of assets in the system

## Notes

This README is based on the available codebase context. Due to index size limits, some file contents may not be available. For a complete understanding of all modules and features, you may need to expand this documentation based on your full codebase knowledge. The framework appears to be actively developed with comprehensive test coverage for the Assetcues platform's core business functionalities.

Wiki pages you might want to explore:
- [Profile Tests (GAU & LEAU Approval Levels) (DheerajNair123/AssetcuesAutomation)](/wiki/DheerajNair123/AssetcuesAutomation#4.2.1)
- [Glossary (DheerajNair123/AssetcuesAutomation)](/wiki/DheerajNair123/AssetcuesAutomation#6)
### Citations
**File:** tests/auth.setup.ts (L1-83)
```typescript
import { test as setup } from '@playwright/test';
import dotenv from 'dotenv';
import { CommonPage } from '../pages/CommonPage';

dotenv.config();

setup('authenticate', async ({ page }) => {
const commonPage = new CommonPage(page);
const start = Date.now();
  await page.goto(
    'https://qasuccess.tracknmanage.com',
    {
    waitUntil: 'domcontentloaded',
    timeout: 60000
    }
  );
  console.log(
  `Load time: ${Date.now() - start} ms`
);

  await page
    .getByRole('textbox', { name: 'Enter Email' })
    .fill(process.env.APP_USERNAME!);

  await page
    .getByRole('textbox', { name: 'Enter Password' })
    .fill(process.env.APP_PASSWORD!);

  await page
    .getByRole('button', {
      name: 'Log in',
      exact: true
    })
    .click();

    await commonPage.handleContinuePopup();

    //  try {
//   await page
//     .getByRole('button', { name: 'Continue' })
//     .waitFor({ state: 'visible', timeout: 5000 });

//   await page
//     .getByRole('button', { name: 'Continue' })
//     .click();
// } catch {
//   console.log('No active session popup found');
// }

await page
  // .getByText('Group Super Admin Profile')
  .getByText('LE Application User Profile').nth(1)
  .click();

await page
  .getByRole('button', {
      name: 'Submit'
  })
  .click();
await page.waitForTimeout(5000);

// console.log(
//   'Settings Icon Count:',
//   await page
//     .locator('mat-icon[data-mat-icon-name="settings"]')
//     .count()
// );

console.log(
  'Current URL:',
  page.url()
);
const storage = await page.evaluate(() => ({
    localStorage: { ...localStorage },
    sessionStorage: { ...sessionStorage }
}));

// console.log(JSON.stringify(storage, null, 2));
await page.context().storageState({
    path: 'playwright/.auth/user.json'
});
});

```
**File:** pages/transfers/PhysicalTransfer.ts (L1-47)
```typescript
import { expect, Page } from '@playwright/test';

export class PhysicalTransferPage {
    constructor(private page: Page) {}

    async open() {
        await this.page
            .locator('div')
            .filter({ hasText: 'Transfers' })
            .nth(3)
            .hover();

        await this.page
            .getByRole('link', {
                name: 'Initiate Physical Tranfer',
            })
            .click();
            await this.page.waitForTimeout(1000);
        // await expect(this.page).toHaveURL(/initiate-physical-transfer/);
    }

    async initiatePhysicalTransfer(
        transferNumber: string,
        remarks: string
    ) {
        await this.open();

        const row = this.page.locator('tbody tr', {
            has: this.page.getByText(transferNumber, { exact: true }),
        });

        await row.click();

        await this.selectAllAssets();

        await this.page
            .getByRole('textbox', {
                name: /Enter/i,
            })
            .fill(remarks);

        await this.page
            .getByRole('button', {
                name: 'Initiate Physical Transfer',
            })
            .click();
    }
```
**File:** tests/settings/userRoleManagement/Profiles/GAU/AllApprovals.spec.ts (L1-28)
```typescript
import { test } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

import { SettingsMenuPage } from '../../../../../pages/settings/SettingsMenuPage';
import { ProfilesPage } from '../../../../../pages/settings/UserRoleManagement/Profiles/GAU/AllGAU';

test.setTimeout(120000);

test('Create Profile', async ({ page }) => {
    const settingsMenu = new SettingsMenuPage(page);

    await page.goto(process.env.BASE_URL!);

    const profilesPage = new ProfilesPage(page);

    await settingsMenu.openMenu('User Role Management');

    await profilesPage.openProfiles();
    await profilesPage.clickAddNew();

    await profilesPage.createProfile(
        `Test_${Date.now()}`
    );
    await profilesPage.clickSubmit();
});

```
**File:** tests/settings/userRoleManagement/Profiles/LEAU/Approval3.spec.ts (L32-36)
```typescript
    const created =
        await profilesPage.createProfile(
            'Approval_profile_3',
            'Approval Level 3'
        );
```
**File:** tests/settings/userRoleManagement/Profiles/LEAU/Approval3.spec.ts (L38-43)
```typescript
    if (!created) {
        test.skip(
            true,
            'Approval Level 3 not available'
        );
    }
```
