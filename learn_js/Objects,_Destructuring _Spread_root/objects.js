// ! 1. Objects
// * An object stores related information using key-value pairs.

// Example employee record:

const employee = {
    id: 1,
    name: "Anoj",
    age: 23,
    salary: 25000,
    department: "Backend",
    isActive: true
};

// Access object properties
// 1. using Dot:
employee.id
employee.name

// 2. Bracket:
employee["name"]
employee["department"]

// * tips: Both work, but dot notation is usually cleaner.
// * Bracket notation is useful when the property name is stored in a variable:

// You can update existing properties or add new ones.(Update or create new one)
employee.salary = 30000;
employee.city = "kathmandu";
console.log(employee)

// delete a property:
delete employee.age;
console.log(employee)


// ! 2. Nested Objects
// * Objects can contain other objects.
// * Objects can contain other objects.
// Examples:
const user = {
    id: 1,
    name: "Anoj",
    email: "anoj@example.com",

    address: {
        city: "Kathmandu",
        country: "Nepal",
        postalCode: "44600"
    },

    skills: ["Python", "Django", "JavaScript"]
};

// 1. Access nested properties:
console.log("--------------------")
console.log(`user with id: ${user.id} his name is ${user.name}, and he lives in ${user.address.city} ${user.address.country}, ${user.address.postalCode}, His skill are ${user.skills}`)
console.log(user.skills[0]);

// 2. update nested properties:
console.log(user.address.city = "bhaktapur");

// * 3. Optional chaining (?.)
// Sometimes an API response may not contain a property.
// This can cause an error:
// console.log(user.company.name); [you get error here If company doesn't exist, JavaScript throws an error.] 

// Use optional chaining:
console.log(user.company?.name);
// Tips: This is useful when working with API data where some fields may be missing.

// ! 3. Object Destructuring
// Destructuring lets you extract properties from an object and store them in variables.

// * Without destructuring:
const employees = {
    name: "Anoj",
    salary: 25000,
    department: "Backend"
};

// const name = employees.name;
// const salary = employees.salary;
// const department = employees.department;

// * With destructuring:
const {name, salary, department} = employees;
console.log(name, salary, department)


// Rename variables while destructuring
const {name: emplyoeeName, salary: employeeSalary} = employees;
console.log(emplyoeeName, employeeSalary);
// Important: name is the property name; employeeName is your new variable name.

// Default values
// what if a property doesn't exist?
// Example
const {city = "kathmandu"} = employees;
console.log(city)
// The default value is used only when the property is missing or undefined.

// !4. Array Destructuring:
// Example
const skills = ["Python", "Django", "JavaScript"];

const [first, second, third] = skills;
console.log(first, second, third);

// you can skip values as well
const [st, ,nd] = skills;
console.log(st, nd)
// * Remember:
// - Object destructuring uses property names.
// - Array destructuring uses positions.


// ! 5. Spread Operator (...)
// The spread operator expands the contents of an array or object.

// * A. Spread with arrays
const backendSkills = ["python", "Django"];
const frontendSkills = ["javaScript", "React.Js"]