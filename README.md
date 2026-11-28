
# ELEC 3 - Node.js Programming

## Student Information

- **Name:** JOSHUA A. TAEZA
- **Section:** IV-BSIT C
- **Course:** ELEC 3 - Node.js Programming
- **Submission:** Set 1

## About This Repository

This repository contains my Set 1 activities for Node.js Programming. The activities focus on npm package management, modular programming, command-line applications, file management, and error handling.

## Activity Overview

| Activity | Description | Project Folder |
|---|---|---|
| N1 | Node.js setup and npm package management | [N1 Project](set1/n1-setup) |
| N2 | Command-line modular calculator | [N2 Project](set1/n2-calculator) |
| N3 | Text file management using fs and path | [N3 Project](set1/n3-file-manager) |

---

## N1 - Project Setup and Package Management

This activity demonstrates project initialization, npm scripts, dependencies, and development dependencies.

### Packages Used

- Chalk - Adds colors to terminal output.
- Nodemon - Automatically restarts the program during development.

### How to Run

From the repository root:

```powershell
cd set1/n1-setup
npm install
npm start
```

### Screenshots

**Node.js and npm Version Check**

![Version Check](set1/n1-setup/screenshots/01_version_check.png)

**Package Configuration**

![Package JSON](set1/n1-setup/screenshots/02_package_json.png)

**Program Output**

![Program Output](set1/n1-setup/screenshots/03_npm_start.png)

### Written Answers

[View N1 Written Answers](set1/n1-setup/N1_answers.docx)

---

## N2 - Modular Calculator

A command-line calculator that uses separate modules for mathematical operations and result formatting.

### Source Files

- operations.js - Mathematical functions.
- formatter.js - Output formatting.
- index.js - Command-line input, validation, and execution.

### How to Run

From the repository root:

```powershell
node set1/n2-calculator/index.js add 24 6
node set1/n2-calculator/index.js subtract 24 6
node set1/n2-calculator/index.js multiply 24 6
node set1/n2-calculator/index.js divide 24 6
node set1/n2-calculator/index.js average 12 18 24
```

### Error Handling

```powershell
node set1/n2-calculator/index.js divide 24 0
node set1/n2-calculator/index.js power 24 6
```

### Screenshots

**Addition**

![Addition](set1/n2-calculator/screenshots/01_addition.png)

**Subtraction**

![Subtraction](set1/n2-calculator/screenshots/02_subtraction.png)

**Multiplication**

![Multiplication](set1/n2-calculator/screenshots/03_multiplication.png)

**Division**

![Division](set1/n2-calculator/screenshots/04_division.png)

**Average**

![Average](set1/n2-calculator/screenshots/05_average.png)

**Division by Zero**

![Division Error](set1/n2-calculator/screenshots/06_division_by_zero.png)

**Unknown Operation**

![Unknown Operation](set1/n2-calculator/screenshots/07_unknown_operation.png)

---

## N3 - File Manager with fs and path

A command-line application that manages text files using the built-in fs and path modules.

### Supported Operations

- Create a text file.
- Read file contents.
- Append additional text.
- Delete a selected file.
- List all stored files.
- Handle missing and duplicate files.

### How to Run

From the repository root:

```powershell
node set1/n3-file-manager/index.js create demo.txt "Hello Node.js"
node set1/n3-file-manager/index.js read demo.txt
node set1/n3-file-manager/index.js update demo.txt "Additional content"
node set1/n3-file-manager/index.js list
node set1/n3-file-manager/index.js delete demo.txt
```

### Screenshots

**Create Files**

![Create Files](set1/n3-file-manager/screenshots/01_create_files.png)

**Read File**

![Read File](set1/n3-file-manager/screenshots/02_read_file.png)

**Update File**

![Update File](set1/n3-file-manager/screenshots/03_update_file.png)

**Delete File**

![Delete File](set1/n3-file-manager/screenshots/04_delete_file.png)

**List Files**

![List Files](set1/n3-file-manager/screenshots/05_list_files.png)

**Read Missing File**

![Missing File](set1/n3-file-manager/screenshots/06_read_missing_file.png)

**Delete Missing File**

![Delete Missing File](set1/n3-file-manager/screenshots/07_delete_missing_file.png)

---

## Technologies Used

- JavaScript
- Node.js
- npm
- Chalk
- Nodemon
- Visual Studio Code
- Git
- GitHub

## Learning References

- [Node.js Crash Course - Traversy Media](https://www.youtube.com/watch?v=32M1al-Y6Ag)
- [Official Node.js Documentation](https://nodejs.org/docs/latest/api/)

## Author

**JOSHUA A. TAEZA**

IV-BSIT C
