let arr:number[]=[1,2,4,5,6];
let n:number=arr.length+1;
let expectedSum:number= (n*(n+1))/2;
let actualSum:number=0
for(let num of arr){
    actualSum=actualSum+num;
}
let missingNumber:number=expectedSum-actualSum;
console.log("missing number is: "+missingNumber);