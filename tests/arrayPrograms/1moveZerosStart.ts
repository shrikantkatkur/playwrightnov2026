export {}

let input:number[]=[1,4,0,3,5,0,7,0];
//str arr[]=[];

let startArr:number[]=[];

for(let num of input){
    if(num===0){
     startArr.push(num);
    }
}

for(let num of input){
    if(num!==0){
        startArr.push(num);
    }
}

console.log(startArr);