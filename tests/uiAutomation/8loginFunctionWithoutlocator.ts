
import { Page } from '@playwright/test';

export class LoginPage {

    // Declare Page object
    page: Page;

    // Constructor
    constructor(page: Page) {
        this.page = page;
    }

    // Reusable login function
    async login(username: string, password: string): Promise<void> {

        await this.page.goto('https://example.com');

        await this.page.getByPlaceholder('Username').fill(username);

        await this.page.getByPlaceholder('Password').fill(password);

        await this.page.getByRole('button', { name: 'Login' }).click();

    }
}


import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Verify successful login', async ({ page }) => {

    // Create object of LoginPage class
    const loginPage = new LoginPage(page);

    // Call reusable login function
    await loginPage.login('admin', 'admin123');

    // Verify successful login
    await expect(
        page.getByRole('heading', { name: 'Dashboard' })
    ).toBeVisible();

});
