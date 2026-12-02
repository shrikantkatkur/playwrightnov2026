export{}
let input:string="hi everyone this is shrikant";
let result:string="";
let words:string[]=input.split(" ");
for(let w of words){
    let caps:string=w.substring(0,1).toUpperCase();
    let remChars:string=w.substring(1);
    result=result+caps+remChars+" ";
}
console.log(result);