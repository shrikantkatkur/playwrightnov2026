import { test as base } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

type MyFixtures = {
  homePage:HomePage;

};

export const test = base.extend<MyFixtures>({
  // generics in Typescript //classes, methods

  homePage: async ({ page }, use) => { //use -> function to call when setup is done
    const homePage = new HomePage(page);
    await homePage.goto();
    await use(homePage);
  }

   });

export const expect=test.expect;