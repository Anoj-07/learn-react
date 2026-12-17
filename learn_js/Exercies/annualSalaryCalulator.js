// Exercise 2: Salary calculator

// Create a function called calculateAnnualSalary().

// Requirements:
// - Accept monthly salary as a parameter.
// - Calculate annual salary.
// - Return the result.


const calculateAnnualSalary = (monthlySalary) => {
    return monthlySalary * 12;
}

const annualSalary = calculateAnnualSalary(25000);
const tax = annualSalary * 1 / 100
const finalSalary = annualSalary - tax;

console.log(`Your annual salary is: ${annualSalary}`);
console.log(`Your annual tax is: ${tax}`);
console.log(finalSalary);

