// Exercise 3 – Even or odd
// Try implementing this yourself:
// checkNumber(10); // Even
// checkNumber(7);  // Odd


// Requirements:
// - Create a function called checkNumber.
// - Accept a number as a parameter.
// - Use the modulo (%) operator.
// - Return "Even" or "Odd".

const checkNumber = (number) => {
    if (number % 2 === 0) {
        return "Even";
    }
    return "odd";
}

const result = checkNumber(7)
console.log(result)