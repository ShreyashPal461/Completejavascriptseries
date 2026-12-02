const name = "shreyash"
const Repocount= 50

console.log(`my name is ${name} and my replo count is ${Repocount}`);

//2nd way to denote the string
const gameName = new String("shreyash");
console.log(gameName.charAt(2)) //r
console.log(gameName.indexOf('r')); //2

const newstring = gameName.substring(0,4)
console.log(newstring); //shre


const anotherstring = gameName.substring(-8,4)
console.log(anotherstring) //shre


const another = gameName.slice(-8,4)
console.log(another) //shre



const newstringone=  "   shreyash   ";
console.log(newstringone)
console.log(newstringone.trim()); 

const url = "https://psychic-space-yodel%20jj7r9qjx5x63q5qj.github.dev"
console.log(url.replace('%20', '-' )); //https://psychic-space-yodel-jj7r9qjx5x63q5qj.github.dev