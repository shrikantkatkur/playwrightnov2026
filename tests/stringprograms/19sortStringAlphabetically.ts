export{}
//approach 1
let str: string = "shrikant";

let sortedStr = str
  .split("")
  .sort()
  .join("");

console.log(sortedStr);

//approach 2 without using sort
let str1: string = "shrikant";

let arr: string[] = str1.split("");

let n: number = arr.length;

for (let i = 0; i < n; i++) {
    for (let j = 0; j < n - i - 1; j++) {

        if (arr[j] > arr[j + 1]) {

            let temp = arr[j];
            arr[j] = arr[j + 1];
            arr[j + 1] = temp;

        }
    }
}

let result = arr.join("");

console.log(result);