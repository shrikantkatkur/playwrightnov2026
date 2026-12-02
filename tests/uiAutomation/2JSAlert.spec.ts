import{test,expect,Locator} from '@playwright/test'

test('JS Alert handling',async({page})=>{

    //handling alert using dialog

    page.on('dialog',async dialog=>{
        console.log(dialog.message());// to print alert message
        //dialog.accept();// to accept JS Alert
       // dialog.dismiss();//to dismiss JS Alert
       dialog.accept('Shrikant');//to accpet promt alert with test
        dialog.type();//Returns dialog's type, can be one of alert, beforeunload, confirm or prompt.

    })

    await page.goto('https://testautomationpractice.blogspot.com/');
    //to check load complete- Page.waitForLoadState(state?: "load" | "domcontentloaded" | "networkidle" | undefined
    /*
    //Simple Alert
   await  page.locator('//button[@id="alertBtn"]').click();

   //Confirmation Alert
   await page.locator('#confirmBtn').click();
   await page.waitForTimeout(5000);
*/
   //Promt Alert
   await page.locator('#promptBtn').click();
   await page.waitForTimeout(5000);
   console.log(await page.locator('//p[@id="demo"]').innerText());

    
})