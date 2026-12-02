let string1:string="My name is Shrikant and My"

let wrs:string[]=string1.split(" ");
const fr=new Map<string,number>();
for(let w of wrs){
let count:number=fr.get(w)||0;
fr.set(w,count+1);
}
for(let[key,value] of fr){
    console.log(`${key} : ${value}`);
}
