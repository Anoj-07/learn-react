// Now let's do something closer to a real backend application.
// Imagine you have an API returning product information.

const products = [
    { id: 1, name: "Laptop", price: 80000, inStock: true },
    { id: 2, name: "Mouse", price: 1500, inStock: true },
    { id: 3, name: "Keyboard", price: 3000, inStock: false },
    { id: 4, name: "Monitor", price: 25000, inStock: true },
    { id: 5, name: "Headphones", price: 5000, inStock: false }
];


// ! Requirement 1: Get only available products.
availableProduct = products.filter((prod) => {
    return prod.inStock
})
console.log(availableProduct)

// ! Requirement 2: Get only product names.
productName = products.map((prodName) => {
    return prodName.name
})
console.log(productName)

// ! Requirement 3: Calculate the total price of available products.
totalPrice = products.reduce((total, prodPrice) => {
    return total + prodPrice.price
}, 0)
console.log(totalPrice)