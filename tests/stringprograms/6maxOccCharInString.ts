let s6:string="shrikkaaaaantttt";
let words4:string[]=s6.split("");
let fr6=new Map<string,number>();
for(let wr4 of words4){
    let count6:number=fr6.get(wr4)||0;
    fr6.set(wr4,count6+1);
}
let maxChar:string="";
let maxCount:number=0;
for(let[key,value] of fr6){
    if(value>maxCount){
        maxCount=value;
        maxChar=key;
    }
}
console.log(`Max Count char is ${maxChar} with ${maxCount} times`);