function maxSumOfThree(arr: number[]): number {
    let maxSum = 0;

    for (let i = 0; i <= arr.length - 3; i++) {
        const sum = arr[i] + arr[i + 1] + arr[i + 2];

        if (sum > maxSum) {
            maxSum = sum;
        }
    }

    return maxSum;
}

const arr1: number[] = [2, 1, 5, 1, 3, 2];

console.log(maxSumOfThree(arr1)); // 9