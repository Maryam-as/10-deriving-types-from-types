/**
 * typeof
 */
const userName = 'Max';
// let userName = 'Max';
console.log(typeof userName); // This is just JavaScript

// TypeScript also has a typeof operator
// using let => result: type UserName = string
type UserName = typeof userName; // type UserName = "Max"
