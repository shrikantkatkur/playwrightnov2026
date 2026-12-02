
import{test,expect,Locator} from '@playwright/test'

test('iframeDemo',async({page})=>{
await page.goto('https://jqueryui.com/autocomplete/');
//await page.locator('//input[@id="tags"]').fill('java');
//locate frmae using page.frmaeLocator
const myframe=await page.frameLocator('.demo-frame');
//locating a element inside frame usinf frame.locator
await myframe.locator('#tags').fill('java');
await page.waitForTimeout(5000);
//How to handle nested i frames
// const parentFrame=page.frameLocator('#parent-frame');
// const childframe=parentFrame.frameLocator('#child-frame');
// await childframe.locator('#button').click();
})

