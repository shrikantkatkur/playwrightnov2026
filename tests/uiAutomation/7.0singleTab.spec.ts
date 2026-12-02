import{test,expect,Locator} from '@playwright/test'
//browser-context-page
test('multipleTab',async({page,context})=>{
    await page.goto('https://demo.automationtesting.in/Windows.html');
   //need to write context.waitForEvent('page')  before clciking on link otherwisw we miss the event
    const newPromise=context.waitForEvent('page');
    await page.locator('//a[@href="http://www.selenium.dev"]').click()
        const newPage=await newPromise
        console.log("new tab title: "+await newPage.title());
        await page.waitForTimeout(5000);

        //navigate back to first page or tab
        await page.bringToFront()
        // print tile of first page or tab
        console.log("first tab title: "+await page.title());

})