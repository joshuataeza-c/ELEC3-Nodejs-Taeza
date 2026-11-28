
// Full Name: JOSHUA A. TAEZA
// Section: IV-BSIT C
// Course: ELEC 3 - Node.js
// Activity: N3 - File Manager with fs and path
// Date: November 28, 2026

const fs = require("node:fs");
const path = require("node:path");

// Storage directory for text files.
const storage = path.join(__dirname, "files");

// Receive arguments from the terminal.
const [action, filename, ...words] = process.argv.slice(2);
const content = words.join(" ");

// Display student information.
console.log("========================================");
console.log("          FILE MANAGEMENT TOOL");
console.log("========================================");
console.log("Student: JOSHUA A. TAEZA");
console.log("Section: IV-BSIT C");
console.log("Activity: N3");
console.log("----------------------------------------");

// Validate the filename and construct its path.
function getFilePath(name) {
    if (
        !name ||
        path.basename(name) !== name ||
        path.extname(name).toLowerCase() !== ".txt"
    ) {
        throw new Error("Please enter a valid .txt filename.");
    }

    return path.join(storage, name);
}

// Create a new file.
function createFile(name, text) {
    fs.writeFileSync(getFilePath(name), text, {
        encoding: "utf8",
        flag: "wx"
    });

    console.log("New file created: " + name);
}

// Read an existing file.
function readFile(name) {
    const text = fs.readFileSync(getFilePath(name), "utf8");

    console.log("Reading file: " + name);
    console.log("Content: " + text);
}

// Append new content to a file.
function updateFile(name, text) {
    const filePath = getFilePath(name);

    if (!fs.existsSync(filePath)) {
        throw new Error("File does not exist.");
    }

    fs.appendFileSync(filePath, "\n" + text, "utf8");

    console.log("File updated: " + name);
}

// Delete an existing file.
function deleteFile(name) {
    fs.unlinkSync(getFilePath(name));

    console.log("File removed: " + name);
}

// Display all stored files.
function listFiles() {
    const entries = fs.readdirSync(storage, {
        withFileTypes: true
    });

    const files = entries.filter(entry => entry.isFile());

    console.log("Total files: " + files.length);

    files.forEach((file, index) => {
        const filePath = path.join(storage, file.name);

        console.log("----------------------------------------");
        console.log("File Number: " + (index + 1));
        console.log("Full Path: " + filePath);
        console.log("File Name: " + path.basename(filePath));
        console.log("Extension: " + path.extname(filePath));
        console.log("Contents:");
        console.log(fs.readFileSync(filePath, "utf8"));
    });
}

// Execute commands and handle errors.
try {
    fs.mkdirSync(storage, { recursive: true });

    switch (action) {
        case "create":
            createFile(filename, content);
            break;

        case "read":
            readFile(filename);
            break;

        case "update":
            updateFile(filename, content);
            break;

        case "delete":
            deleteFile(filename);
            break;

        case "list":
            listFiles();
            break;

        default:
            console.log("Invalid command.");
            console.log("Available commands:");
            console.log("create, read, update, delete, list");
    }
} catch (error) {
    if (error.code === "ENOENT") {
        console.log("Error: File does not exist.");
    } else if (error.code === "EEXIST") {
        console.log("Error: File already exists.");
    } else {
        console.log("Error: " + error.message);
    }
}

console.log("========================================");
