// Full Name: JOSHUA A. TAEZA
// Section: IV-BSIT C
// Course: ELEC 3 - Node.js
// Activity: N2 - Modular Calculator
// Date: November 28, 2026

// Format the calculator output.
function formatResult(operation, numbers, result) {
    const symbols = {
        add: "+",
        subtract: "-",
        multiply: "*",
        divide: "/"
    };

    if (operation === "average") {
        return `Average (${numbers.join(", ")}) = ${result}`;
    }

    return `${numbers[0]} ${symbols[operation]} ${numbers[1]} = ${result}`;
}

module.exports = { formatResult };
