// A function is a reusable block of code that performs a particular task.

function add(a, b) {
    return a + b;
}

res = add(1, 3)
console.log(`Result: ${res}`)

// Function expressions
const addition = function(x, y) {
    return x + y;
}
console.log(`Additions: ${addition(10, 50)}`)


// Arrow functions
// Modern JavaScript frequently uses arrow functions.

const sum = (a, p) => {
    return a + p;
}

c = sum(1, 1);
console.log(`Sum: ${c}`)