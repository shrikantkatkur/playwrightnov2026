
import { test, expect } from '@playwright/test';

test('interviewpracticeLogin', async ({ page }) => {

    // Step 1: Navigate to the application
    await page.goto('https://www.saucedemo.com/');

    // Step 2: Enter username
    await page.getByPlaceholder('Username').fill('standard_user');

    // Step 3: Enter password
    await page.getByPlaceholder('Password').fill('secret_sauce');

    // Step 4: Click on Login button
    await page.getByRole('button', { name: 'Login' }).click();

    // Step 5: Verify successful login
    await expect(page).toHaveURL(/inventory.html/);

    // Step 6: Verify Products heading
    await expect(page.getByText('Products')).toBeVisible();

});
