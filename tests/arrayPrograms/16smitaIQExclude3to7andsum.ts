
export{}
//TypeScript program – Exclude elements from index 3 to 7 and calculate the sum
let a: number[] = [3, 1, 5, 6, 4, 2, 1, 9, 2, 1];

let sum = 0;

for (let i = 0; i < a.length; i++) {
    if (i < 3 || i > 7) {
        sum = sum + a[i];
    }
}

console.log(sum);