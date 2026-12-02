export{}
//to reomve junk
let input: string = "jhfhds667$%#$#^HGHJGJ9899";

input = input.replace(/[^a-zA-Z0-9]/g, "");

console.log(input);

//to print only junk
let input1: string = "jhfhds667$%#$#^HGHJGJ9899";

let result: string = input1.replace(/[a-zA-Z0-9]/g, "");

console.log(result);