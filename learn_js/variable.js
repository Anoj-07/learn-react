// Because const prevents reassignment.
// Important: const does not make objects or arrays completely immutable.

// Use const by default. Use let when reassignment is necessary. Avoid var in modern JavaScript.

// let a = 10
// console.log(a=20)


const employee = {
    name: 'Anoj',
    salary: 25000
}
salaryUpdated = employee.salary
console.log(`${employee.name} your updated salary is:, ${salaryUpdated = 28000}`)

// Prefer === and !== in your code.
console.log(5 === '5') //type compare and then value
console.log(5 == '5') // don't compare types