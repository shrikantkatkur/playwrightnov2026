
export {}
const numbers = [5, 2, 8, 1, 3,3,1];
let result:number[]=[];
for(let i=0;i<numbers.length;i++){
  let isDup:boolean=false;
  for(let j=0;j<result.length;j++){
    if(numbers[i]==result[j]){
      isDup=true;
      break;
    }
  }
  if(isDup==false){
    result[result.length]=numbers[i];
  }
  
}
console.log(result)

 
