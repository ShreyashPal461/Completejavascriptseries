const accountId=123;
let accountemail = "shreyash@gmail.com";
var accountpasswd="12345";
accountcity="jaipur";
let accountstate;


// prefer not to use var
// because of use in block scope and functional block  
accountemail="hc@gmail.com";
accountpasswd="233243";
accountcity="lucknow";

console.log(accountId);
console.table([accountemail,accountpasswd,accountcity]);
