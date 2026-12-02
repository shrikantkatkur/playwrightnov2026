export{}
let input:string="aaaaabbbbcccdddddeef";
let output:string="";
let map=new Map<string,number>();
for(let ele of input.split("")){
  map.set(ele,(map.get(ele)||0)+1);
}
for(let [k,v] of map){
  output=output+k+(v-1);
}
console.log(output)