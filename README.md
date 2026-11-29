# Elec3_NodeJS_Program (Set 1)

**Name:** Mark Allen Medrano
**Section:** IV-BSIT B

**Repository:** https://github.com/Aizz27/ELEC3-Nodejs-Medrano

## Activities

- **N1:** Project setup, npm, and package.json
- **N2:** Modular calculator (custom modules)
- **N3:** File manager using fs and path

## Requirements

- Node.js (LTS) and npm installed (check with `node --version` and `npm --version`)
- Git installed (check with `git --version`)

## Get the code

**1. Clone the repository** (first time only):

    git clone https://github.com/Aizz27/Elec3_NodeJS_Program.git
    cd Elec3_NodeJS_Program

**2. Switch to the Set 1 branch:**

    git checkout set-1

If Git says the branch is not found, download the latest branches first and try again:

    git fetch origin
    git checkout set-1

**3. Already cloned before? Get the latest changes:**

    git checkout set-1
    git pull origin set-1

**4. Check that it worked:**

    git branch

The `*` should be next to `set-1`. You should also see the folders N1-setup, N2_modular_calculator, N3_file_manager, and screenshots.

**Note:** After the Set 1 pull request is merged, all the code is also on the `main` branch:

    git checkout main
    git pull origin main

## How to run

Open a terminal in the main project folder (Elec3_NodeJS_Program), then run the program you want.

**N1: Project setup, npm, and package.json**

The node_modules folder is not uploaded to GitHub, so install the packages first:

    cd N1-setup
    npm install
    npm start
    cd ..

This runs index.js through the start script in package.json and prints a hello message with my name.

**N2: Modular calculator**

    node N2_modular_calculator/app.js

Choose an operation from the menu (1 to 5), then type two numbers. Choose 6 to exit.

**N3: File manager**

    node N3_file_manager/file_manager.js

Choose an option from the menu (1 to 8). Choose 8 to exit. Files are saved in the N3_file_manager/files folder.

## Screenshots

### N1: Project setup, npm, and package.json

Node.js and npm versions:

![N1 versions](screenshots/N1_versions.png)

The package.json file:

![N1 package.json](screenshots/N1_package_json.png)

Running the project with npm start:

![N1 npm start](screenshots/N1_npm_start.png)

### N2: Modular calculator

Addition and subtraction:

![N2 output 1](screenshots/N2_output1.png)

Multiplication and division:

![N2 output 2](screenshots/N2_output2.png)

Power and exit:

![N2 output 3](screenshots/N2_output3.png)

### N3: File manager

Create a file and read a file:

![N3 output 1](screenshots/N3_output1.png)

List all files and add text to a file:

![N3 output 2](screenshots/N3_output2.png)

Rename a file, delete a file, and list files again:

![N3 output 3](screenshots/N3_output3.png)

Show file info and read a file:

![N3 output 4](screenshots/N3_output4.png)

Read a file and exit:

![N3 output 5](screenshots/N3_output5.png)
