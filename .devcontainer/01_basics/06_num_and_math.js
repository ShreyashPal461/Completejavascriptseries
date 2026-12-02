const balance = new Number(100)
console.log(balance); //[Number : 100]
console.log(balance.toString().length); //3
console.log(balance.toFixed(1)); //100.0
const otherNumber = 123.754 
console.log(otherNumber.toPrecision(1)) //1e+2
const hundreds = 100000
console.log(hundreds.toLocaleString('en-IN')); //100,000


console.log(Math.abs(-1)); // 1
console.log(Math.round(4.5)) // 5
console.log(Math.ceil(4.2));
console.log(Math.floor())