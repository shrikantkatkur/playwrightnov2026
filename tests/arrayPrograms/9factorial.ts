
export{}
function factorial(num: number): number {
    let fact = 1;

    for (let i = 1; i <= num; i++) {
        fact =fact* i;
    }

    return fact;
}

console.log(factorial(5));

console.log("using recurcal");

function recfactorial(num: number): number {
    if (num === 0 || num === 1) {
        return 1;
    }

    return num * recfactorial(num - 1);
}

console.log(recfactorial(5));