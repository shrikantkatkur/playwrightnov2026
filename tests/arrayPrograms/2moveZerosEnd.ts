export {}

let input:number[]=[1,2,0,5,0,3,0,8,0,9];

let arrEnd:number[]=[];

for(let num of input){
    if(num!==0){
        arrEnd.push(num);
    } 
}
while(arrEnd.length<input.length){
    arrEnd.push(0);
}

console.log(arrEnd);