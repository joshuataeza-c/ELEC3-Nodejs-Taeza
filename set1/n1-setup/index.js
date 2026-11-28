// Full Name: JOSHUA A. TAEZA
// Section: IV-BSIT C
// Course: ELEC 3 - Node.js
// Activity: N1 - Project Setup and Package Management
// Date: November 28, 2026

const chalk = require("chalk");

// Student information.
const student = {
    name: "JOSHUA A. TAEZA",
    section: "IV-BSIT C",
    course: "ELEC 3 - Node.js"
};

// Display information using colored text.
console.log(chalk.blue.bold("================================"));
console.log(chalk.cyan.bold("     NODE.JS STARTER PROJECT"));
console.log(chalk.blue.bold("================================"));

console.log(chalk.yellow("Name: ") + student.name);
console.log(chalk.yellow("Section: ") + student.section);
console.log(chalk.yellow("Course: ") + student.course);

console.log("Activity: N1");
console.log("Date: " + new Date().toLocaleDateString());

console.log(chalk.green.bold("Program executed successfully!"));
console.log(chalk.blue.bold("================================"));