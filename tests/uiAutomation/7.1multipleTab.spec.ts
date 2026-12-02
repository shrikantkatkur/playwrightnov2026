
import{test,expect,Locator} from '@playwright/test'

test.only('openMultitabs',async({page,context})=>{
    const pages = [];
    await page.goto('https://demo.automationtesting.in/Windows.html');

for (let i = 0; i < 3; i++) {
  //Promise -Represents the completion of an asynchronous operation
//Promise.all-to Runs multiple async operations together.//newPage[]
  const [newPage] = await Promise.all([
    //waits for newly opened tab/window.
    context.waitForEvent('page');
    await page.locator('//a[@href="http://www.selenium.dev"]').click()
  ]);

  pages.push(newPage);
}

// Switch to 2nd tab
await pages[1].bringToFront();

console.log(await pages[1].title())
await page.waitForTimeout(5000);

await pages[2].bringToFront();

console.log("printing last tab title:- "+await pages[1].title())
await page.waitForTimeout(5000);

})

let age: number = 30;

age = "Shrikant";