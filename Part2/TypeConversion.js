let username= "Ramesh2004@";
console.log(username);
console.log(typeof username);

let username2= 1234;
console.log(username2);
console.log(typeof username2);

let convertUsername2= String(username2);
console.log(convertUsername2);
console.log(typeof convertUsername2);

let strExample= "1234adcd";
console.log(strExample);
console.log(typeof strExample);

let convertStrExample= Number(strExample);
console.log(convertStrExample);
console.log(typeof convertStrExample);



let isLoggedIn="";
console.log(isLoggedIn);
console.log(typeof isLoggedIn);

let convertIsLoggedIn= Boolean(isLoggedIn);
console.log(convertIsLoggedIn);
console.log(typeof convertIsLoggedIn);

let numLoggedIn=Number(convertIsLoggedIn);
console.log(numLoggedIn);
console.log(typeof numLoggedIn);


// It is called implicit type Concersion
let val=4;
console.log(val);
let negVal= -val;
console.log(negVal);

// Some Operation
console.log(2+2);
console.log(2-2);
console.log(2*2);
console.log(2/2);
console.log(2%2);
console.log(2**2);

let s1="ramesh";
let s2='das';
let s3= s1+" "+s2;
console.log(s3);


// If in starting have higher data type then it will convert the lower data type to higher data type
// And if have two variable with diff data type if one is string then it will convert the other variable to string and perform the operation
console.log("1"+2);
console.log(1+"2");
console.log("1"+2+3);
console.log(1+2+"3");


let sub1,sub2,sub3,sub4,sub5;
sub1=sub2=sub3=sub4=sub5=0;
console.log(sub1,sub2,sub3,sub4,sub5);


// In JS have no concept of pre and post increment but we can use ++ and -- operator
let currScore=69;
++currScore;
console.log(currScore);

currScore++;
console.log(currScore);


/**
 * Go here and read about data types in JS
 * https://developer.mozilla.org/en-US/docs/Glossary/Type
 */