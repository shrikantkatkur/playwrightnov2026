
/*
1.	Write a program in typescript to get frequency of each number of given Array to  return in object format
const arr = [1, 2, 44, 1, 2, 3, 45, 78, 77, 77, 45];

*/ 
//first method 
export{}
const arr = [1, 2, 44, 1, 2, 3, 45, 78, 77, 77, 45];

let frequency: { [key: number]: number } = {};

for (let num of arr) {

    if (frequency[num]) {
        frequency[num]++;
    } else {
        frequency[num] = 1;
    }

}

console.log(frequency);
//first method 