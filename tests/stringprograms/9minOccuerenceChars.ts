let str9:string="ssshhhcxssrrrrrrrryuuuu";
let words9:string[]=str9.split("");
console.log(words9);
let fr9=new Map<string,number>();
for(let wr9 of words9){
    let count:number=fr9.get(wr9)||0;
    fr9.set(wr9,count+1);
}
let minChar:string="";
let minCount:number=Infinity;
for(let [key,value] of fr9){
    if(value<minCount){
        minCount=value;
        minChar=key;
    }
}
console.log(minChar +" times "+ minCount);