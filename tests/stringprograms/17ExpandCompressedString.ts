
// input-a3bc4d3e2
// output-aaaabcccccddddeee
export{}

let input: string = "a2b4cd6e7";

let output: string = "";

for (let i = 0; i < input.length; i++) {
    let char = input[i];

    if (i + 1 < input.length && !isNaN(Number(input[i + 1]))) {
        //Because when we are at the last character, there is no next character to check. 
        // This condition prevents us from checking beyond the string's length.
        let count = Number(input[i + 1]) + 1;

        output =  output+char.repeat(count);
        i++; // Skip the number
    } else {
        output += char;
    }
}

console.log(output);