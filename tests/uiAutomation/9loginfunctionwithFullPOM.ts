
import { Page, Locator } from '@playwright/test';

export class LoginPage {

    // Declare page
    page: Page;

    // Declare locators
    username: Locator;
    password: Locator;
    loginButton: Locator;

    // Constructor
    constructor(page: Page) {

        this.page = page;

        // Initialize locators
        this.username = page.getByPlaceholder('Username');
        this.password = page.getByPlaceholder('Password');
        this.loginButton = page.getByRole('button', { name: 'Login' });

    }

    // Reusable login function // no ned function while creating beacuse we are insde class
    async login(username: string, password: string): Promise<void> {

        await this.page.goto('https://example.com');

        await this.username.fill(username);

        await this.password.fill(password);

        await this.loginButton.click();

    }
}


import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Verify successful login', async ({ page }) => {

    // Create object of LoginPage
    const loginPage = new LoginPage(page);

    // Call reusable login function
    await loginPage.login('admin', 'admin123');

    // Verify Dashboard
    await expect(
        page.getByRole('heading', { name: 'Dashboard' })
    ).toBeVisible();

});
