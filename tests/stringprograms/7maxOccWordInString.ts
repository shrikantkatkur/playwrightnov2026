let str7:string=" am I am shrikant I I am Shrikant";
let words7:string[]=str7.split(" ");
let fr7=new Map<string,number>();
for(let wr7 of words7){
    let count7=fr7.get(wr7)||0;
    fr7.set(wr7,count7+1);
}
let maxWord7:string="";
let maxCount7:number=0;
for(let [key,value] of fr7){
    if(value>maxCount7){
        maxCount7=value;
        maxWord7=key;
    }
}

for(let [key,value] of fr7){
    if(value==maxCount7){
       console.log(key)
    }
}

console.log("max occuered word is "+maxWord7);
console.log("max occuered times "+maxCount7);