export{}
let n: number = 10;
let first: number = 0;
let second: number = 1;

console.log(first);
console.log(second);

for (let i = 3; i <= n; i++) {
    let next = first + second;
    console.log(next);

    first = second;
    second = next;
}