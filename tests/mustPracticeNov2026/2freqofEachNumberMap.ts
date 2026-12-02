export{}
const arr = [1, 2, 2, 3, 3, 3, 4]; 
const frequency=new Map<number,number>();
for(let num of arr){
    const count:number=frequency.get(num)||0;
    frequency.set(num,count+1);
}
console.log(frequency);