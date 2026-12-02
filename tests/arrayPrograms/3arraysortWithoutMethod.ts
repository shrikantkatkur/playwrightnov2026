export {}
const numbers = [5, 2, 8, 1, 3,45,66,77,85];
     for (let i = 0; i<numbers.length; i++) {
        for (let j = i+1; j<numbers.length; j++) {
                if (numbers[i] < numbers[j]) {//descending order
                let temp = numbers[i];
                numbers[i] = numbers[j];
                numbers[j] = temp;
            }
        }
    }
    console.log(numbers);

 
