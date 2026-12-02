
//replace dup chars with $
let input1 = "Shrikant Katkur";
let input = input1.toLowerCase();
let map = new Map<string, number>();
let result = "";

for (let ele of input) {

    const count: number = map.get(ele) || 0;
    map.set(ele, count + 1);

    if (map.get(ele)== 1) {
       result = result+ ele;
         } 
    else {
        
      result = result+"$";
    }
}

console.log(result);