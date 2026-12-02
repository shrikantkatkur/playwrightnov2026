//input="my#job$is%sdet"
//output="te#dss$ib%ojym"


let input: string = "my#job$is%sdet";
let output: string = "";

let arr: string[] = input.split("");

for (let i = arr.length - 1; i >= 0; i--) {
    if (arr[i] >= 'a' && arr[i] <= 'z') {
        output += arr[i];
    }
}

let j = 0;

for (let i = 0; i < input.length; i++) {
    if (input[i] >= 'a' && input[i] <= 'z') {
        // Replace alphabet with reversed alphabet
        let count = 0;

        for (let k = input.length - 1; k >= 0; k--) {
            if (input[k] >= 'a' && input[k] <= 'z') {
                if (count === j) {
                    arr[i] = input[k];
                    break;
                }
                count++;
            }
        }
        j++;
    }
}

console.log(arr.join(""));
