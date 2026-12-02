export {};

let arr:number[]=[1,2,3,2,4,1];

let unique=new Set<number>();
let duplicate:number[]=[];

for(let num of arr)
{
    if(unique.has(num))
    {
        duplicate.push(num);
    }
    else
    {
        unique.add(num);
    }
}
console.log(duplicate);
console.log(unique);