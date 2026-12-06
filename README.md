# ELEC3-Nodejs-Medrano

**Name:** Mark Allen Medrano
**Section:** IV-BSIT B

**Repository:** https://github.com/Aizz27/ELEC3-Nodejs-Medrano

## Activities

**Set 1**

- **N1:** Project setup, npm, and package.json
- **N2:** Modular calculator (custom modules)
- **N3:** File manager using fs and path

**Set 2**

- **N4:** Basic HTTP server
- **N5:** REST API with Express (students)
- **N6:** Middleware and API testing (tasks)

## Requirements

- Node.js (LTS) and npm installed (check with `node --version` and `npm --version`)
- Git installed (check with `git --version`)
- Postman (or a similar tool) to try the N5 routes

## Get the code

**1. Clone the repository** (first time only):

    git clone https://github.com/Aizz27/ELEC3-Nodejs-Medrano.git
    cd ELEC3-Nodejs-Medrano

**2. Switch to the branch you want** (set-1 or set-2):

    git checkout set-2

If Git says the branch is not found:

    git fetch origin
    git checkout set-2

**3. Already cloned before? Get the latest changes:**

    git checkout set-2
    git pull origin set-2

**4. Check that it worked:**

    git branch

The `*` should be next to `set-2`. You should also see the SET1 or SET2 folder with its activity folders and a screenshots folder.

**Note:** After the pull requests are merged, all the code is also on the `main` branch:

    git checkout main
    git pull origin main

## How to run

Open a terminal in the main project folder (ELEC3-Nodejs-Medrano), then run the program you want.

The node_modules folders are not uploaded to GitHub, so run `npm install` first in N1, N5, and N6.

**Set 1**

    cd SET1/N1-setup
    npm install
    npm start
    cd ../..

    node SET1/N2_modular_calculator/app.js

    node SET1/N3_file_manager/file_manager.js

**Set 2**

    node SET2/N4_http_server/server.js

    cd SET2/N5_rest_api
    npm install
    npm start
    cd ../..

    cd SET2/N6_middleware_testing
    npm install
    npm start
    cd ../..

N2 and N3 show a menu. Type the number of the option you want. N3 saves its files in `SET1/N3_file_manager/files`.

N4, N5, and N6 are servers that all use port 3000, so run only one at a time (press `Ctrl + C` to stop one).

- **N4:** open `/`, `/about`, `/api/info`, or any other path (404) in the browser.
- **N5:** use Postman with `/api/students` (GET, POST) and `/api/students/:id` (GET, PUT, DELETE).
- **N6:** POST, PUT, and DELETE on `/api/tasks` need the header `x-api-key: medrano123`. To run the tests, keep the server running, open a second terminal, then run:

      cd SET2/N6_middleware_testing
      node test.js

## Screenshots

### Set 1

**N1: Project setup, npm, and package.json**

Node.js and npm versions:

![N1 versions](SET1/screenshots/N1_versions.png)

The package.json file:

![N1 package.json](SET1/screenshots/N1_package_json.png)

Running the project with npm start:

![N1 npm start](SET1/screenshots/N1_npm_start.png)

**N2: Modular calculator**

Addition and subtraction:

![N2 output 1](SET1/screenshots/N2_output1.png)

Multiplication and division:

![N2 output 2](SET1/screenshots/N2_output2.png)

Power and exit:

![N2 output 3](SET1/screenshots/N2_output3.png)

**N3: File manager**

Create a file and read a file:

![N3 output 1](SET1/screenshots/N3_output1.png)

List all files and add text to a file:

![N3 output 2](SET1/screenshots/N3_output2.png)

Rename a file, delete a file, and list files again:

![N3 output 3](SET1/screenshots/N3_output3.png)

Show file info and read a file:

![N3 output 4](SET1/screenshots/N3_output4.png)

Read a file and exit:

![N3 output 5](SET1/screenshots/N3_output5.png)

### Set 2

**N4: Basic HTTP server**

The home route (`/`):

![N4 output 1](SET2/screenshots/N4_output1.png)

The about route (`/about`):

![N4 output 2](SET2/screenshots/N4_output2.png)

The JSON info route (`/api/info`):

![N4 output 3](SET2/screenshots/N4_output3.png)

A route that does not exist (`/xyz`) shows the 404 page:

![N4 output 4](SET2/screenshots/N4_output4.png)

**N5: REST API with Express**

The package.json file with the Express dependency:

![N5 output 1](SET2/screenshots/N5_output1.png)

Get all students (GET):

![N5 output 2](SET2/screenshots/N5_output2.png)

Running the API with npm start:

![N5 output 3](SET2/screenshots/N5_output3.png)

Add a student (POST) and check the list again:

![N5 output 4](SET2/screenshots/N5_output4.png)

Update a student's course (PUT):

![N5 output 5](SET2/screenshots/N5_output5.png)

The list after the update:

![N5 output 6](SET2/screenshots/N5_output6.png)

Get a student that does not exist (404):

![N5 output 7](SET2/screenshots/N5_output7.png)

Add a student without a course (400):

![N5 output 8](SET2/screenshots/N5_output8.png)

Delete a student (DELETE):

![N5 output 9](SET2/screenshots/N5_output9.png)

**N6: Middleware and API testing**

The server running, with the logger printing each request:

![N6 output 1](SET2/screenshots/N6_ouput1.png)

Running test.js: all 8 tests pass:

![N6 output 2](SET2/screenshots/N6_output2.png)
