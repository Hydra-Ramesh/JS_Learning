const name="Ankita";
const age=19;
// console.log("My name is "+username+" and I am "+age+" years old.");
console.log(`My name is ${name} and I am ${age} years old.`);

const PORT=process.env.PORT || 3000;
console.log(`Server is running at http://localhost:${PORT}`);

const username="Ankita2007@";
const password=1234567;
const convertedPassword=String(password);   
console.log(username.length);
console.log(convertedPassword.length);

console.log(username.toUpperCase());
console.log(username.toLowerCase());


let fullname="ramesh";
console.log(fullname);
let partialName=fullname.substring(0,3);
console.log(partialName);
let anotherPartialName=fullname.substring(4)
console.log(anotherPartialName);

let email="ankita2007@gmail.com";
let partialEmail=email.slice(0,10);
console.log(partialEmail);
let anotherPartialEmail=email.slice(11);
console.log(anotherPartialEmail);

let fullEmail="ramesh.das@iitg.ac.in";
let domainMail="iitg.ac.in";
let isValidEmail=fullEmail.endsWith(domainMail) || fullEmail.includes(domainMail);  
// Self Create String index@
let enteredEmailDomain=fullEmail.substring(fullEmail.indexOf("@")+1);
console.log(domainMail===enteredEmailDomain);


let mistakedEmail="    ankita 2007@gmail.com      ";
let trimmedEmail=mistakedEmail.trim();
let correctedEmail=trimmedEmail.replace(/\s/g, "");
console.log(trimmedEmail);
console.log(correctedEmail);