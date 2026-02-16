// "use strict";
// console.log(
//     1 
//     +
//     4
// )
// This is the concept of ECMA6

// In JS have 2 type of Data Type
// 1. Primitive Data Type
// 2. Non-Primitive Data Type

// Primitive Data Type
// 1. String
let name="Ankita";
console.log(name);
console.log(typeof name);
console.log(typeof(name));
// 2. Number
let age = 19;
console.log(age);
console.log(typeof age);
// 3. Boolean
let isMarried = false;
console.log(isMarried);
console.log(typeof isMarried);
// 4. Null
let haveBaby = null;
console.log(haveBaby);
console.log(typeof haveBaby);
// 5. Undefined
let address;
console.log(address);
console.log(typeof address);
// 6. Symbol
let id = Symbol("123");
console.log(id);
console.log(typeof id);
// 7. NaN
let result = 0 / 0;
console.log(result);
console.log(typeof result);
// 8. BigInt
let bigNumber = 1234567890123456789012345678901234567890n;
console.log(bigNumber);
console.log(typeof bigNumber);

// Non-Primitive Data Type=> Collection of Primitives Data Type and also called as Reference Data Type
// 1. Object
let user = {
    name: "Ankita",
    age: 19,
    isMarried: false,
    address:{
        city: "Mecheda",
        state: "West Bengal"
    },
    hobbies: ["Reading", "Traveling", "Cooking"]
}