export{}
const arr = [1, 2, 2, 3, 3, 3, 4];

const frequency: { [key: number]: number } = {};

for (let i = 0; i < arr.length; i++) {

  const num = arr[i];

  if (frequency[num] === undefined) {
    frequency[num] = 1;
  } else {
    frequency[num]++;
  }
}

console.log(frequency);