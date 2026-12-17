// Scope determines where a variable can be accessed.

// There are three important types to understand.
//1. Global scope

const company = 'Dream Company';

function showCompany() {
    console.log(`your fav ${company}?`);
}
showCompany()

// Function scope
// The variable is only accessible inside its function.
function getUser() {
    const username = "Anoj";

    console.log(`your username is: ${username}`);
}
getUser();
// console.log(username); // Error cannot be access the username

// Block scope
// Variables declared with let and const are restricted to their block.
// This is also one reason modern JavaScript developers prefer let and const over var.
if (true) {
    let age = 23;
    const name = "Anoj";
}
console.log(age);  // Error
console.log(name); // Error