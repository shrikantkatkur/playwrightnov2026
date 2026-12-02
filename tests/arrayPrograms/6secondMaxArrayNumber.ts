export {}
/*
let  uniqueArray = [5, 2, 8, 1, 3];
let numbers = [...new Set( uniqueArray)];
     for (let i = 0; i<numbers.length; i++) {
        for (let j = i+1; j<numbers.length; j++) {
                if (numbers[i] > numbers[j]) {//ascending order
                let temp = numbers[i];
                numbers[i] = numbers[j];
                numbers[j] = temp;
            }
        }
    }
    console.log(numbers[numbers.length-2])//1st method 
    //2nd method 
    numbers.pop()//removes max number
    console.log(numbers.pop());//reomves 2nd max number and print it

console.log("-------------------")
*/

export{}

let input:number[]=[11,45,78,44,1234,77,123,-79];
let max:number=-Infinity;
let second:number=-Infinity;
for(let num of input){
    if(num>max){
        second=max;
        max=num;
    }
    else if(num>second && num!=max){
        second=num;
    }
}
console.log(second);


    