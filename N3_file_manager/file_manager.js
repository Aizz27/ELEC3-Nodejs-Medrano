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

function appendToFile(name, text) {
  fs.appendFileSync(path.join(folder, name), "\n" + text);
  console.log(`Added text to: ${name}`);
}

function renameFile(oldName, newName) {
  fs.renameSync(path.join(folder, oldName), path.join(folder, newName));
  console.log(`Renamed ${oldName} to ${newName}`);
}

function deleteFile(name) {
  fs.unlinkSync(path.join(folder, name));
  console.log(`Deleted: ${name}`);
}

function fileInfo(name) {
  const fullPath = path.join(folder, name);
  const info = fs.statSync(fullPath);
  console.log("\nName      :", path.basename(fullPath));
  console.log("Extension :", path.extname(fullPath));
  console.log("Size      :", info.size, "bytes");
  console.log("Location  :", fullPath);
}

async function main() {
  const rl = readline.createInterface({ input, output });

  while (true) {
    console.log("\n=== File Manager ===");
    console.log("1. Create a file");
    console.log("2. Read a file");
    console.log("3. List all files");
    console.log("4. Add text to a file");
    console.log("5. Rename a file");
    console.log("6. Delete a file");
    console.log("7. Show file info");
    console.log("8. Exit");
    const choice = await rl.question("Choose (1-8): ");

    try {
      if (choice === "1") {
        const name = await rl.question("File name (example: notes.txt): ");
        const content = await rl.question("Text to write: ");
        createFile(name, content);
      } else if (choice === "2") {
        readFile(await rl.question("File name to read: "));
      } else if (choice === "3") {
        listFiles();
      } else if (choice === "4") {
        const name = await rl.question("File name: ");
        const text = await rl.question("Text to add: ");
        appendToFile(name, text);
      } else if (choice === "5") {
        const oldName = await rl.question("Current file name: ");
        const newName = await rl.question("New file name: ");
        renameFile(oldName, newName);
      } else if (choice === "6") {
        deleteFile(await rl.question("File name to delete: "));
      } else if (choice === "7") {
        fileInfo(await rl.question("File name: "));
      } else if (choice === "8") {
        console.log("Goodbye!");
        break;
      } else {
        console.log("Invalid choice. Please choose 1 to 8.");
      }
    } catch (error) {
      if (error.code === "ENOENT") {
        console.log("Error: that file does not exist.");
      } else {
        console.log("Error:", error.message);
      }
    }
  }

  rl.close();
}

main();
