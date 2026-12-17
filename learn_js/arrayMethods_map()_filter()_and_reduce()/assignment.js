const employees = [
    { id: 1, name: "Anoj", age: 23, salary: 25000, department: "Backend" },
    { id: 2, name: "Ram", age: 25, salary: 35000, department: "Frontend" },
    { id: 3, name: "Hari", age: 24, salary: 20000, department: "Backend" },
    { id: 4, name: "Sita", age: 26, salary: 45000, department: "DevOps" },
    { id: 5, name: "Gita", age: 22, salary: 30000, department: "Frontend" }
];

// ! 1. Extract all employee names into a new array.
const employeeName = employees.map((empName) => {
    return empName.name
})
console.log(employeeName)

// ! 2. Find employees whose salary is greater than 25,000.
const employeeSalary = employees.filter((empSalary) => {
    return empSalary.salary > 25000;
}).map((empSalary) => {
    return empSalary.name;
})
console.log(employeeSalary);

// ! 3. Calculate the total salary of all employees.
const employeesTotalSalary = employees.reduce((sum, totalSalary) => {
    return sum + totalSalary.salary;
}, 0);
console.log(employeesTotalSalary)


// ! 4. Find the names of employees who:
// * - Work in the Backend department.
// * - Earn more than 20,000.

const employeeDepartment = employees.filter((dep) => {
    return dep.department === "Backend" & dep.salary > 20000
}).map((empName) => {
    return empName.name
})
console.log(employeeDepartment)

// ! 5. Calculate the average salary of employees.
const totalSalary = employees.reduce((total, employee) => {
    return total + employee.salary;
}, 0);

const averageSalary = totalSalary / employees.length;

console.log(averageSalary);