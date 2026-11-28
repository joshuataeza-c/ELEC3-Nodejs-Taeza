// Full Name: JOSHUA A. TAEZA
// Section: IV-BSIT C
// Course: ELEC 3 - Node.js
// Activity: N2 - Modular Calculator
// Date: November 28, 2026

// Basic mathematical functions.
const add = (a, b) => a + b;

const subtract = (a, b) => a - b;

const multiply = (a, b) => a * b;

function divide(a, b) {
    if (b === 0) {
        throw new Error("Cannot divide a number by zero.");
    }

    return a / b;
}

function average(...numbers) {
    const total = numbers.reduce(
        (sum, number) => sum + number, 0
    );

    return total / numbers.length;
}

// Export the calculator functions.
module.exports = {
    add,
    subtract,
    multiply,
    divide,
    average
};