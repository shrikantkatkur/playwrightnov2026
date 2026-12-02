
export{}
let str8:string="aaaaabbbbcccdddddeef";
let output:string="";
let fr8=new Map<string,number>();
for(let ele of str8.split("")){
  let count7=fr7.get(ele)||0;
    fr8.set(ele,count7+1);
    //fr8.set(ele,(fr8.get(ele)||0)+1);
  }

for(let[key,value] of fr8){
    output+=key+value;
}
console.log(output);