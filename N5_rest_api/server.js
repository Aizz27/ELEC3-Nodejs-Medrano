const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

let students = [
  { id: 1, name: "May Anne Canlas", course: "BSIT" },
  { id: 2, name: "Mark Allen Medrano", course: "BSIT" },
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

app.post("/api/students", (req, res) => {
  const { name, course } = req.body;
  if (!name || !course) {
    return res.status(400).json({ message: "Name and course are required" });
  }
  const newStudent = { id: nextId++, name, course };
  students.push(newStudent);
  res.status(201).json(newStudent);
});

app.put("/api/students/:id", (req, res) => {
  const student = students.find((s) => s.id === Number(req.params.id));
  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }
  const { name, course } = req.body;
  if (name) student.name = name;
  if (course) student.course = course;
  res.json(student);
});


app.delete("/api/students/:id", (req, res) => {
  const index = students.findIndex((s) => s.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: "Student not found" });
  }
  const removed = students.splice(index, 1);
  res.json({ message: "Student deleted", student: removed[0] });
});

app.listen(PORT, () => {
  console.log(`REST API is running at http://localhost:${PORT}`);
});
