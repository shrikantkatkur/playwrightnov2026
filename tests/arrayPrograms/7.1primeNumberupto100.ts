
export{}
let num:number=100;
let arr:number[]=[];
for(let i=2;i<=num;i++){
  let count:number=0;
  for(let j=1;j<=num;j++){
    if(i%j===0){
      count++;
    }
  }
  if(count==2){
    arr.push(i)
  }
}
console.log("Prime numbers upto "+num  +" are\n"+arr);