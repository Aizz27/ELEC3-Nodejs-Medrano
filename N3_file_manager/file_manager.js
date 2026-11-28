const fs = require("fs");
const path = require("path");
const readline = require("readline/promises");
const { stdin: input, stdout: output } = require("process");

// All my files are kept inside a folder called "files"
const folder = path.join(__dirname, "files");
if (!fs.existsSync(folder)) {
  fs.mkdirSync(folder);
}

function createFile(name, content) {
  fs.writeFileSync(path.join(folder, name), content);
  console.log(`Created: ${name}`);
}

function readFile(name) {
  const text = fs.readFileSync(path.join(folder, name), "utf8");
  console.log(`\n--- ${name} ---`);
  console.log(text);
}

function listFiles() {
  const files = fs.readdirSync(folder);
  if (files.length === 0) {
    console.log("The folder is empty.");
    return;
  }
  console.log("\nFiles:");
  files.forEach((file, index) => {
    console.log(`${index + 1}. ${file} (${path.extname(file) || "no extension"})`);
  });
}

