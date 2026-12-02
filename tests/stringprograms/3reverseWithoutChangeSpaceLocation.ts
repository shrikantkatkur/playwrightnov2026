
export{}
let input:string="My name is Shrikant"
let rev:string="";
for(let word of input.split(" ")){
    let opWord:string="";
    for(let i of word.split("")){
        opWord=i+opWord;
    }
    rev=rev+" "+opWord

}
console.log(rev);

