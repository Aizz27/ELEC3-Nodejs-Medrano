const express = require("express");

const app = express();
const PORT = 3000;

// Built-in middleware: read JSON from the request body
app.use(express.json());

// My logger middleware: prints every request
function logger(req, res, next) {
  console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.url}`);
  next();
}
app.use(logger);

let tasks = [
  { id: 1, title: "Finish N6 activity", done: false },
  { id: 2, title: "Record the video", done: false },
];

app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});

app.get("/api/tasks/:id", (req, res) => {
  const task = tasks.find((t) => t.id === Number(req.params.id));
  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }
  res.json(task);
});

// 404 handler (it goes last)
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.listen(PORT, () => {
  console.log(`Server with middleware is running at http://localhost:${PORT}`);
});
