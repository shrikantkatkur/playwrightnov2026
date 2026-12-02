
export{}


let str:string="MOM123";
let rev:string="";
for(let i=str.length-1;i>=0;i--){
rev=rev+str[i];
}
console.log(rev);
console.log("-------------------->>>");
let input:string="Shrikant"
let rev1:string="";
for(let ch of input.split("")){
rev1=ch+rev1;
}
console.log(rev1);

