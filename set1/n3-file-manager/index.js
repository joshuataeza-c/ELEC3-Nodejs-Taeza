// Full Name: JOSHUA A. TAEZA
// Section: IV-BSIT C
// Course: ELEC 3 - Node.js
// Activity: N3 - File Manager
// Date: November 28, 2026

const fs = require("node:fs");
const path = require("node:path");

const storage = path.join(__dirname, "files");
fs.mkdirSync(storage, { recursive: true });

const [action, filename, ...words] = process.argv.slice(2);

console.log("JOSHUA A. TAEZA");
console.log("N3 - File Manager");

// Validate and process the command.
try {
    if (
        !filename ||
        path.basename(filename) !== filename ||
        path.extname(filename).toLowerCase() !== ".txt"
    ) {
        throw new Error("Please enter a valid text filename.");
    }

    const filePath = path.join(storage, filename);

    if (action === "create") {
        fs.writeFileSync(filePath, words.join(" "), {
            encoding: "utf8",
            flag: "wx"
        });

        console.log("New file created: " + filename);
    } else if (action === "read") {
        console.log(fs.readFileSync(filePath, "utf8"));
    } else {
        console.log("Invalid command.");
    }
} catch (error) {
    console.log("Error: " + error.message);
}