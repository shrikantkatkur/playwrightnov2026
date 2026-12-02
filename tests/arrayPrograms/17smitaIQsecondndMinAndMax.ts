//TypeScript program to find the second minimum and second maximum numbers
//aPPROACH 1-RECOMMENDED
let a: number[] = [3, 1, 5, 6, 4, 2, 1, 9, 2, 1];

let min = Infinity;
let secondMin = Infinity;

let max = -Infinity;
let secondMax = -Infinity;

for (let num of a) {

    if (num < min) {
        secondMin = min;
        min = num;
    }
    else if (num < secondMin && num !== min) {
        secondMin = num;
    }

    if (num > max) {
        secondMax = max;
        max = num;
    }
    else if (num > secondMax && num !== max) {
        secondMax = num;
    }
}

console.log("Second Minimum:", secondMin);
console.log("Second Maximum:", secondMax);



//aPPROACH 2-RECOMMENDED
let a: number[] = [3, 1, 5, 6, 4, 2, 1, 9, 2, 1];

// Remove duplicate numbers
let uniqueArray = [...new Set(a)];

// Sort in ascending order
uniqueArray.sort((x, y) => x - y);// ASCENDING ODER,Y-X Dsecending order

let secondMin = uniqueArray[1];
let secondMax = uniqueArray[uniqueArray.length - 2];

console.log("Second Minimum:", secondMin);
console.log("Second Maximum:", secondMax);