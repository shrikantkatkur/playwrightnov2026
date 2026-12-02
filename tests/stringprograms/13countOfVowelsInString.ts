import { clearScreenDown } from "readline";

export {}

let input:string="Shrikannt";

let chars:string[]=input.toLowerCase().split("");
const frquency=new Map<string,number>();

for(let ch of chars){
    if(ch=="a"||ch=="e"||ch=="i"||ch=="o"||ch=="u"){
    let count:number=frquency.get(ch)||0;
    frquency.set(ch,count+1);
}
}
console.log(frquency);

console.log("Using REGEX")

let input1: string = "Shrikannt";

let chars1: string[] = input1.toLowerCase().match(/[aeiou]/g) || [];

const frequency = new Map<string, number>();

for (let ch of chars1) {
    let count: number = frequency.get(ch) || 0;
    frequency.set(ch, count + 1);
}

console.log(frequency);