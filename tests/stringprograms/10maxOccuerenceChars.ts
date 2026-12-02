let str10:string="ssshhhcxssrrrrrrrryuuuu";
let words10:string[]=str10.split("");
let fr10=new Map<string,number>();
for(let wr10 of words10){
    let count:number=fr10.get(wr10)||0;
    fr10.set(wr10,count+1);
}
let maxChar1:string="";
let maxCount1:number=0;
for(let [key,value] of fr10){
    if(value>maxCount1){
        maxCount1=value;
        maxChar1=key;
    }
}
console.log(maxChar1 +" times "+ maxCount1);