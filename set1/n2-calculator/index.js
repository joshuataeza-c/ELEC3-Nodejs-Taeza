// Full Name: JOSHUA A. TAEZA
// Section: IV-BSIT C
// Course: ELEC 3 - Node.js
// Activity: N2 - Modular Calculator
// Date: November 28, 2026

const operations = require("./operations");
const { formatResult } = require("./formatter");
const path = require("node:path");

// Retrieve command-line arguments.
const [operation, ...inputs] = process.argv.slice(2);
const numbers = inputs.map(Number);

console.log("======================================");
console.log("       COMMAND LINE CALCULATOR");
console.log("======================================");
console.log("Student: JOSHUA A. TAEZA");
console.log("Section: IV-BSIT C");
console.log("Activity: N2");
console.log("Program: " + path.basename(__filename));
console.log("--------------------------------------");

// Validate and execute the calculation.
function calculate() {
    if (!Object.hasOwn(operations, operation)) {
        throw new Error("Invalid or unknown operation.");
    }

    if (
        inputs.some(value => value.trim() === "") ||
        numbers.some(number => !Number.isFinite(number))
    ) {
        throw new Error("Please enter valid numbers.");
    }

    if (operation === "average") {
        if (numbers.length < 2) {
            throw new Error("Enter at least two numbers.");
        }
    } else if (numbers.length !== 2) {
        throw new Error("Enter exactly two numbers.");
    }

    const result = operations[operation](...numbers);

    console.log("Operation: " + operation.toUpperCase());
    console.log("Result: " + formatResult(
        operation, numbers, result
    ));
}

// Handle errors without crashing.
try {
    calculate();
} catch (error) {
    console.log("Error: " + error.message);
}

console.log("======================================");