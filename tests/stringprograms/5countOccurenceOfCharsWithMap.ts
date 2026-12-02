
let st:string="cat dog cat dog mouse cat cat"
let word:string=st.split(" ").join("");//DONT MISS "" INSIDE JOIN
let words2:string[]=word.split("");
//define a empty map
const frequency1=new Map<string,number>();
for(let wr of words2){
    const currentCount:number=frequency1.get(wr)||0;
    frequency1.set(wr,currentCount+1);
}

for(let[key,value] of frequency1){
    console.log(`${key} = ${value}`)
}