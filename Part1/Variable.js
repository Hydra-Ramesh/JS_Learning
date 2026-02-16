const userId="123456";


let orderItem="Pizza";
orderItem="Burger";

// Scoping or Hosting Problem
var paymentGateway="PhonePay";
paymentGateway="GooglePay";
// console.log(userId);
// console.log(orderItem);
// console.log(paymentGateway);

let isPaid=true;
// Single Line Comment
/**
 * Multi Line Comment   
 * This is a multi line comment
 * We can write multiple lines of comments here
 * This is useful for providing detailed explanations or documentation for our code
 * It helps other developers understand the purpose and functionality of the code
 * We can also use multi line comments to temporarily disable a block of code during testing or debugging   
 */

console.table({userId,orderItem,paymentGateway,isPaid});
// Use console.error() to log error messages
console.error("This is an error message");
// Use console.warn() to log warning messages
console.warn("This is a warning message");
// alert("This is an alert message");