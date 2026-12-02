export {}
let arr1: number[] = [1, 2, 3, 4, 5];
let arr2: number[] = [3, 4, 5, 6, 7];

let result: number[] = [];
let k = 0;

// Step 1: Merge both arrays
for (let i = 0; i < arr1.length; i++) {
    result[k] = arr1[i];
    k++;
}

for (let i = 0; i < arr2.length; i++) {
    result[k] = arr2[i];
    k++;
}

// Step 2: Remove duplicates using Set
let unique=new Set<number>();
let duplicate:number[]=[];

for(let num of result)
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

console.log(unique);