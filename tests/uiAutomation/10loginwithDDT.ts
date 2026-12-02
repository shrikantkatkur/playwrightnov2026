//Step 2:Create loginData.json

[
  {
    "username": "admin",
    "password": "Admin@123",
    "expected": "success"
  },
  {
    "username": "invalidUser",
    "password": "Wrong@123",
    "expected": "failure"
  },
  {
    "username": "",
    "password": "",
    "expected": "failure"
  }
]

//Step 2: Read JSON in your test
import { test, expect } from '@playwright/test';
import loginData from '../test-data/loginData.json';

test.describe('Login Data Driven Testing', () => {

  for (const data of loginData) {

    test(`Login test for ${data.username || 'empty user'}`, async({page}) => {

      await page.goto('https://example.com/login');

      await page.getByLabel('Username').fill(data.username);
      await page.getByLabel('Password').fill(data.password);

      await page.getByRole('button', { name: 'Login' }).click();

      if (data.expected === 'success') {
        await expect(page).toHaveURL(/dashboard/);
      } else {
        await expect(
          page.getByText('Invalid credentials')
        ).toBeVisible();
      }

    });

  }

});