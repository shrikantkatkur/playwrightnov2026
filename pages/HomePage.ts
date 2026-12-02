/**
 * pages/HomePage.ts
 * Page Object for the Kapruka home page (https://www.kapruka.com).
 */
import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

//inherits navigate, click, fill, isloaded
export class HomePage extends BasePage
{
readonly currencyDropdown: Locator;
readonly consentedToTerms: Locator;

constructor(page: Page)
{
  super(page);
  this.currencyDropdown = page.locator('select[aria-label="Select Currency"]');
  this.consentedToTerms=page.locator("//input[@data-testid='consentedToTerms']");
  //this.currencyDropdown = page.getByRole()
}
async goto():Promise<void>
{
  await this.navigate('/'); //https://www.kapruka.com-from BaseURL
}

async isLoaded(): Promise<void> {
  
  await expect(this.currencyDropdown).toBeVisible();
}
//'INR | USD  - union type operator
//selectOption -> find the visible text "INR", "USD"

async selectCurrency(currency: 'INR' | 'USD'): Promise<void>
{
  await this.currencyDropdown.waitFor({state: 'visible'});
  await this.currencyDropdown.selectOption({label: currency});
  //page reloads afetr selection
  await this.page.waitForLoadState('load');
}

//verify the currency assertion

async verifyCurrency(expected: string): Promise<void>
{
  await expect(this.currencyDropdown).toHaveValue(expected);
}


}