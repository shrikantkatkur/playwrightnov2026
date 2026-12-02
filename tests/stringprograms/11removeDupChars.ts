
export{}
let str11: string = "aasdsjnfsadgadd";
//... Spread Operator-Convert iterable data into individual elements
//... converts set into array

let result = [...new Set(str11)].join("");//for chars
let final12= [...new Set(str12.split(" "))].join(" ");//for words
console.log(result);

//approach 2 without any set method 

let input: string = "aasdsjnfsadgadd";
let result1: string = "";

for (let ele of str11) {
    if (!result1.includes(ele)) {
        result1 = result1 +ele;
    }
}

console.log(result1);


