export{}
let a: string = "Hello";
let b: string = "World123";

a = a + b;   // HelloWorld

b = a.substring(0, a.length - b.length);  // Hello
a = a.substring(b.length);                // World

console.log("a:", a);
console.log("b:", b);