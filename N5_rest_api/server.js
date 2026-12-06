const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

let students = [
  { id: 1, name: "May Anne Canlas", course: "BSIT" },
  { id: 2, name: " Mark Allen Medrano", course: "BSIT" },
];
let nextId = 3;

app.get("/api/students", (req, res) => {
  res.json(students);
});

app.get("/api/students/:id", (req, res) => {
  const student = students.find((s) => s.id === Number(req.params.id));
  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }
  res.json(student);
});

app.listen(PORT, () => {
  console.log(`REST API is running at http://localhost:${PORT}`);
});
