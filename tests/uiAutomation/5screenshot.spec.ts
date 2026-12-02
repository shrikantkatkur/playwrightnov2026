
import { test, expect, Locator } from '@playwright/test';

test('SCREENSHOT', async ({ page }) => {
    await page.goto('https://playwright.dev/');
    //viewport screenshot
    await page.screenshot({path:'viewportScreenshot.png'});
    //fullpage screenshot
    await page.screenshot({path:'fullPage.png',fullPage:true});
   
    //element screnshot
    const getstarted: Locator = page.locator("//a[text()='Get started']");
    await getstarted.screenshot({ path: 'newGift.png' });

    
    //to save in pdf
    await page.pdf({
        path: `screenshot.pdf`,
        format: 'A4'
    });
    await page.waitForTimeout(5000);

})
