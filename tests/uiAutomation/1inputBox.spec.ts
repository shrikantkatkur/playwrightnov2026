import{test,expect, Locator } from '@playwright/test'

test('test input box',async({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/')
await page.getByPlaceholder('Enter Name').fill('shrikant');
await page.getByRole('textbox',{name:'Enter EMail'}).fill('shrikantkatkur@gmail.com');
await page.locator('#phone').fill('9028594784');
await page.getByLabel('Address:').fill('102 D 123 Bhavani peth solapur');

await page.waitForTimeout(5000);

})

test('test Radio button',async({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/')
//await page.getByRole('radio',{name:'Male'}).check();
let malRadio:Locator=await page.locator('#male');
await malRadio.check();

await expect(malRadio).toBeChecked();

await page.waitForTimeout(5000);
let femailRadio:Locator=await page.locator('#female');

await femailRadio.check();
//await expect(femailRadio).to
await page.waitForTimeout(5000);




})

test.only('test checkbox',async({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/')
page.relo
//select a specific checkob and assert
/*
const SundayCheckbox:Locator=page.getByLabel('Sunday');
await SundayCheckbox.check();
await expect(SundayCheckbox).toBeChecked();
await page.waitForTimeout(5000);
*/
//select all checkboxex
/*
let checkboxArr:string[]=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
let days:Locator[]=checkboxArr.map(index =>(page.getByLabel(index)));
for(let day of days){
    await day.check();
    await expect(day).toBeChecked();
}
await page.waitForTimeout(5000);
*/

//slect last 3 checkboxes

let checkboxArr:string[]=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
let days:Locator[]=checkboxArr.map(index =>(page.getByLabel(index)));
/*
for(let day of days.slice(0,3)){
    await day.check();
    await expect(day).toBeChecked();
}
await page.waitForTimeout(5000);
*/
// to select any random checkox

let indexes:number[]=[1,3,4];
for(let i of indexes ){
    await days[i].check();
    //await expect(days[i]).toBeChecked();
    
    await page.waitForTimeout(5000);
}
//npx playwright test 1inputBox.spec.ts --headed
})
