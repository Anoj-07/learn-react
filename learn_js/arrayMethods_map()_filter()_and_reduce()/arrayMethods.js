// 1. map()
// 2. filter()
// 3. reduce()


// Array =>  collection of values stored in a single variable 
const skills = ['python', 'Django', 'PostgreSQL', 'JavaScript'];

console.log(skills);
console.log(skills[0]);
console.log(skills.length)


// ! Arrays containing objects
// * In real applications, you'll frequently receive arrays of objects from APIs.
const employees = [
    { id: 1, name: "Anoj", salary: 25000, department: "Backend" },
    { id: 2, name: "paru", salary: 30000, department: "Frontend" },
    { id: 3, name: "Hari", salary: 20000, department: "Backend" },
    { id: 4, name: "Sita", salary: 35000, department: "DevOps" }
];

// ! map() – Transforming arrays
// * map() creates a new array by transforming every element of an existing array.
// * When to use map():
// - Transforming API data.
// - Extracting specific properties.
// - Formatting values.
// - Rendering lists in React.
// *Syntax:
// array.map((element) => {
//     return newValue;
// });

const number = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const doubled  = number.map((num) => {
    return num * 2;
})

console.log(doubled)

// TODO: Example 1:  Extract Employee names
const employeesName = employees.map((name) => {
    return name.name
})
console.log(`Employee Names: ${employeesName}`)

// ! filter() - Filtering arrays
// * filter() creates a new array containing only the elements that satisfy a condition.
// * When to use filter():
// - Search functionality.
// - Filtering products by price.
// - Finding active users.
// - Filtering employees by department.
// - Displaying only available products.
// * Syntax:
// array.filter((element) => {
//     return condition;
// });


// TODO: Example 1: Find even numbers
const nums = [1, 2, 3, 4, 5, 6, 7, 8]
const evenNumber = nums.filter((num) => {
    return num % 2 === 0;
})
console.log(`Even Numbers: ${evenNumber}`);

//  TODO: Example 2: Print name with Anoj
const empName = employees.filter((en) => {
    return en.name === "Anoj" ;
})
console.log(empName);

// !reduce() – Combining array values
// * reduce() processes an array and combines its elements into a single accumulated result.

// * It can return:
// - A number.
// - A string.
// - An object.
// - Another array.

// * Two important terms:
// Term	Meaning
// Accumulator	Stores the accumulated result
// Current value	Current array element being processed

// * Syntax:
// array.reduce((accumulator, currentValue) => {
//     return updatedAccumulator;
// }, initialValue);

// TODO: Example 1: calulate  Total
const digits = [10, 20, 30, 40, 50, 60, 70, 80];
const total = digits.reduce((add, digi) => {
    return add + digi;
})
console.log(`Total reduce value: ${total}`)

// TODO: Example 2: Calculate total employee salary
const totalsalary = employees.reduce((totalBucks, empls) =>{
    return totalBucks + empls.salary;
}, 0)
console.log(`Total Salary of the employee is: ${totalsalary}`)

// TODO: Example 3: Count employees by department
const departmentCount = employees.reduce((result, emply) => {
    result[emply.department] = (result[emply.department] || 0) + 1;

    return result;
}, {});

console.log(departmentCount)