export{}
let input:string="12222fghfh65";
let result1:string="";
let result2:string="";


for(let s of input){
    if(!(s>='0' && s<='9')){
        result1=result1+s;
    }
    else{
        result2=result2+s;
    }
     
}
   

console.log(result1+result2);