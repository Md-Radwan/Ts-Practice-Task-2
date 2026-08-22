"use strict";
/* Problem 1 statement:
Scenario:
A cinema is building a ticketing system. The ticket price depends on the customer's age because children and senior citizens receive special pricing. You are responsible for creating the function that determines how much a customer should pay for a single ticket.

Task:
Create a function named getTicketPrice. The function should receive the customer's age and return the appropriate ticket price.

Priceing rules: If the person age below 5 years show ticket price 0. If the person age is 5 - 12 years than show ticket price 100. If the person age is 13 - 59 years than show ticket price 200. Else the person age is 60 years or above than show ticket price 120.

*/
Object.defineProperty(exports, "__esModule", { value: true });
function getTicketPrice(age) {
    if (age < 5) {
        return 0;
    }
    else if (age >= 5 && age <= 12) {
        return 100;
    }
    else if (age >= 13 && age <= 59) {
        return 200;
    }
    else {
        return 120;
    }
}
console.log(getTicketPrice(3));
// 0
console.log(getTicketPrice(10));
// 100
console.log(getTicketPrice(25));
// 200
console.log(getTicketPrice(65));
// 120
console.log("----------------------");
/* Problem 2 statement:
Scenario:
An online store wants to show customers whether a product is available before they place an order. The inventory system stores the number of currently available units. Your job is to convert that number into a meaningful status message.

Task:
Create a function named getStockStatus. The function receives the current stock quantity and returns a status string.

status rules: The stock is 0 show Out of stock, 1-5 show Almost sold out, 6-20 show Available and the stock is more than 20 show In stock. */
function getStockStatus(stock) {
    if (stock <= 0) {
        return "Out of Stock";
    }
    else if (stock >= 1 && stock <= 5) {
        return "Almost Sold Out";
    }
    else if (stock >= 6 && stock <= 20) {
        return "Available";
    }
    else {
        return "In Stock";
    }
}
console.log(getStockStatus(0));
// "Out of Stock"
console.log(getStockStatus(3));
// "Almost Sold Out"
console.log(getStockStatus(12));
// "Available"
console.log(getStockStatus(50));
// "In Stock"
// boundary values to double-check:
console.log(getStockStatus(5));
console.log(getStockStatus(6));
console.log(getStockStatus(20));
console.log(getStockStatus(21));
console.log("------------------");
function formatUserProfile(user) {
    return `${user.name} is ${user.age} years old and lives in ${user.city}.`;
}
console.log(formatUserProfile({
    name: "Fahim",
    age: 22,
    city: "Dhaka"
}));
function calculateCartTotal(products) {
    const total = products.reduce((sum, item) => sum + item.price, 0);
    return total;
}
const products = [
    { name: "Keyboard", price: 1500 },
    { name: "Mouse", price: 800 },
    { name: "USB Cable", price: 300 }
];
const products2 = [
    { name: "Book", price: 500 },
    { name: "Pen", price: 50 },
    { name: "Bag", price: 1200 }
];
console.log(calculateCartTotal(products));
console.log(calculateCartTotal(products2));
console.log("--------------------");
function getStudentResult(student) {
    const marks = student.marks;
    const totalMarks = marks.reduce((sum, mark) => sum + mark, 0);
    const averageMark = totalMarks / marks.length;
    const result = averageMark >= 40 ? "Passed" : "Failed";
    return {
        name: student.name,
        average: averageMark,
        result: result
    };
}
console.log(getStudentResult({
    name: "Rafi",
    marks: [80, 75, 90, 85]
}));
console.log(getStudentResult({
    name: "Nabil",
    marks: [30, 35, 40, 25]
}));
//# sourceMappingURL=script.js.map