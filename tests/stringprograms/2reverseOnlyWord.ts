console.log("Reverse only words");
let st1:string="Hi I am Shrikant";
let ar1:string[]=st1.split(" ");
let output="";
for(let i=ar1.length-1;i>=0;i--){
output=output+ar1[i]+" ";
}
console.log(output.trim());