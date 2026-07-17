Overview
Relevant source files
The AssetcuesAutomation repository is a technical test automation framework designed to validate the Assetcues web application. It utilizes a Page Object Model (POM) architecture built on top of Playwright to ensure robust, maintainable, and scalable end-to-end testing of core business modules including Transfers, Retirements, and User Role Management.

Purpose and Scope
The primary goal of this repository is to automate regression and functional testing for the Assetcues platform. It covers complex workflows such as multi-level approval profiles, session persistence across test runs, and detailed configuration settings.

Technology Stack
The project leverages modern web automation tools and libraries:

Language: TypeScript
Test Runner: Playwright Test ^1.60.0 [package.json:11-11()]
Environment Management: dotenv ^17.4.2 [package.json:15-15()]
Type Definitions: @types/node ^25.9.1 [package.json:12-12()]
System Architecture: Code to Logic Mapping
The following diagrams illustrate how the physical code entities map to the logical automation processes and system components.

Test Execution Flow
This diagram shows the relationship between configuration files, setup scripts, and the resulting authenticated state used by the test suites.

Sources: [playwright.config.ts:40-54()], [tests/auth.setup.ts:79-81()], [.env:1-3()]

Page Object Model Interaction
This diagram bridges the Natural Language business modules to the specific Code Entity classes responsible for interacting with those UI sections.















Sources: [tests/settings/notification.spec.ts:7-8()], [tests/settings/configuration.spec.ts:2-3()], [tests/auth.setup.ts:3-8()]

Core Components
Project Setup & Configuration
The project is configured to run tests in parallel using the fullyParallel flag [playwright.config.ts:17-17()]. It uses a dedicated setup project to handle authentication before executing functional tests [playwright.config.ts:40-44()]. Environment variables such as BASE_URL, APP_USERNAME, and APP_PASSWORD are managed via a .env file to keep credentials out of the source code [tests/auth.setup.ts:21-27()].

For detailed instructions on installation and configuration, see Project Setup & Configuration.

Authentication & Session Management
The framework implements a global authentication strategy. The tests/auth.setup.ts file performs the login once, handles the "Active Session" popup via CommonPage.handleContinuePopup(), and saves the browser state to playwright/.auth/user.json [tests/auth.setup.ts:36-81()]. This state is then reused by all subsequent tests to bypass the login UI and reduce execution time [playwright.config.ts:48-48()].

For details on how sessions are persisted and managed, see Authentication & Session Management.

Functional Test Suites
Tests are organized by module within the tests/ directory:

Settings: Validates system configurations and notification toggles [tests/settings/notification.spec.ts:11-30()].
Transfers: (Detailed in child pages) Covers asset movement across locations.
Retirements: (Detailed in child pages) Covers asset disposal workflows.
User Role Management: A comprehensive suite for testing Permission Groups and Approval Profiles.
Getting Started
Install Dependencies: Run npm install to install Playwright and other required packages [package.json:10-17()].
Environment Setup: Create a .env file based on the project requirements including APP_USERNAME, APP_PASSWORD, and BASE_URL [.env:1-3()].
Run Tests: Use npx playwright test to execute the suite. The chromium project will automatically trigger the setup project first to establish a session [playwright.config.ts:51-51()].
Sources:

[playwright.config.ts:1-62()]
[tests/auth.setup.ts:1-82()]
[package.json:1-17()]
[.env:1-3()]
[tests/settings/notification.spec.ts:1-31()]
[tests/settings/configuration.spec.ts:1-23()]
