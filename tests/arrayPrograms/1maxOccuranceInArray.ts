export{}
let input:number[]=[12,44,12,44,12,12,13,15,1,1,1,1];
let map=new Map<number,number>();
for(let ele of input){
 // map.set(ele,(map.get(ele)||0)+1);
   const count:number=map.get(ele)||0;
    map.set(ele,count+1);
}
let maxKey:number=0;
let maxCount:number=0;
for(let [key,value] of map){
  if(value>maxCount){
    maxKey=key;
    maxCount=value;
  }
}
for(let [key,value] of map){
    if(value==maxCount){
  console.log(`Most ocured number is ${key} with ${value} times`);
  }
}.
