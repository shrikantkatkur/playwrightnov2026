
export{}
const input:number[]=[4,4,5,7,8,8];
let max=-Infinity;
let Secondmax=-Infinity;
for(let num of input){
    if(num>max){
        Secondmax=max;
        max=num;
    }else(num>Secondmax &&num!=max)
    {
        Secondmax=num;
    }
}
console.log(Secondmax);