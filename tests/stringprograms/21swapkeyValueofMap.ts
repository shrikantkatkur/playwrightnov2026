
export{}
const map1=new Map<string,number>(
    [
    ['A',1],
    ['B',2],
    ['C',3]
    ] )
    console.log(map1);
    
const map2=new Map<number,string>();
for(const [key,value] of map1){
    map2.set(value,key);
}
console.log(map2);