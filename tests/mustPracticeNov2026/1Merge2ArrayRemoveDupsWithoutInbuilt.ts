
export{}
let arr1:number[]=[1,2,2,4,6,7,8,9,0,4,4];
let arr2:number[]=[2,3,5,7,6,7,];
let result:number[]=[];
for(let i=0;i<arr1.length;i++){
  let isDup=false;
  for(let j=0;j<result.length;j++){
    if(arr1[i]===result[j]){
      isDup=true;
      break;
    }
  }
  if(!isDup){
    result[result.length]=arr1[i];
  }
}
console.log(result);
for(let i=0;i<arr2.length;i++){
  let isDup=false;
  for(let j=0;j<result.length;j++){
    if(arr2[i]===result[j]){
      isDup=true;
      break;
    }
  }
  if(!isDup){
    result[result.length]=arr2[i];
  }
}
console.log(result);
