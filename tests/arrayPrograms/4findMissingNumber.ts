export{}

//Approach 1: Using a for loop (best for interviews)

let arr1: number[] = [31, 32, 33, 35];

for (let i = arr1[0]; i <= arr1[arr1.length - 1]; i++) {

    if (!arr1.includes(i)) {
        console.log("Missing number:", i);
    }

}

//Approach 2: Using formula

let arr:number[]=[1,2,4,5,6];
let n:number=arr.length+1;
let expectedSum:number= (n*(n+1))/2;
let actualSum:number=0
for(let num of arr){
    actualSum=actualSum+num;
}
let missingNumber:number=expectedSum-actualSum;
console.log("missing number is: "+missingNumber);