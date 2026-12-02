
//import{Page,Locator,expect} from '@playwright/test';
let str1:String="tHIS IS TRING WITH DOUBLE QUATE";
let str2:String='tHIS IS TRING WITH sINGLE QUATE';
let str3:String=`tHIS IS TRING WITH bACKTICK QUATE`;
console.log(str1);
console.log(str2);
console.log(str3);

//Where to use backtick to use variable in string
let num:number=100;
console.log("Number is",num);//valid
console.log("Number is num");//Invalid for Double quate
console.log('Number is num');//Invalid for Single quate
console.log(`Number is num`);//Invalid for Backtick quate
console.log(`Number is ${num}`);//always pass varibale with ${variable} for Backtick quate


