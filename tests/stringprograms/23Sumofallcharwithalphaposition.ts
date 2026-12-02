
export {}

function sumOfCharacters(input: string): number {

    let sum: number = 0;

    for (let ele of input.toLowerCase()) {

        sum = sum+ele.charCodeAt(0) - 96;
 //Convert character to alphabet position using charCodeAt(0)-96 and add it to sum.

    }

    return sum;
}

console.log(sumOfCharacters("abcd")); 
console.log(sumOfCharacters("abc")); 
console.log(sumOfCharacters("xyz"));