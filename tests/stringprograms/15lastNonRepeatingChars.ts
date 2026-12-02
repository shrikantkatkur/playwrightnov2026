export{}

let s6:string="aabxbycc";
let words4:string[]=s6.split("");
let fr6=new Map<string,number>();
for(let wr4 of words4){
    let count6:number=fr6.get(wr4)||0;
    fr6.set(wr4,count6+1);
}
let result:string="";

for(let wr4 of words4){
    if(fr6.get(wr4)==1){
        result=wr4; //for first non repeating char put break on next line
    }
}
   if(result==""){
   console.log("no non repeating char"); 
   }
   else{
console.log(result);
   }