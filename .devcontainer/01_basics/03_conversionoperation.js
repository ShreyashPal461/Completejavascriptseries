let score = "30abc"
console.log(score)  //30abc
console.log(typeof score) //string
console.log(typeof(score)) //string


let valueInNumber = Number(score)
console.log(typeof valueInNumber) //number
console.log(valueInNumber) //NaN



// "33" => 33
// "33ABC" => NaN
// true =>1


let isloggedIn = 1
let BooleanIsloggedIn = Boolean(isloggedIn)
console.log(BooleanIsloggedIn)


let somenumber= 44
let stringnumber = String(somenumber)
console.log(stringnumber)
console.log(typeof stringnumber)

//SOME BASIC OPERATION BUT ITS IMPORTANT

console.log("1" + 2) //12
console.log(1 + "2") //12 
console.log("1" + 2 + 2) //122
console.log(1+ 2 + "2") //32 see carefully when we use in the back of the number string 
console.log(true) //true
console.log(+true) //1
console.log(+"") //0
let countergame=100
++countergame 
console.log(countergame); //101

// command -> node .devcontainer/01_basics/03_conversionoperation.js  