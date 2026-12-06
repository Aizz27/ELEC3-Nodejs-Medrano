const express = require("express");

const app = express();
const PORT = 3000;
const API_KEY = "medrano123";

// ---------- Middleware ----------

// 1. Built-in middleware: read JSON from the request body
app.use(express.json());

// 2. My logger middleware: prints every request
function logger(req, res, next) {
  console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.url}`);
  next();
}
app.use(logger);

// 3. My auth middleware: only requests with the right key can change data
function checkApiKey(req, res, next) {
  if (req.headers["x-api-key"] !== API_KEY) {
    return res.status(401).json({ message: "Unauthorized: missing or wrong API key" });
  }
  next();
}

// 4. My validation middleware: checks the task before saving it
function validateTask(req, res, next) {
  const { title } = req.body;
  if (!title || title.trim() === "") {
    return res.status(400).json({ message: "Title is required" });
  }
  next();
}

// ---------- Routes ----------
let tasks = [
  { id: 1, title: "Finish N6 activity", done: false },
  { id: 2, title: "Record the video", done: false },
];
let nextId = 3;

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

app.post("/api/tasks", checkApiKey, validateTask, (req, res) => {
  const task = { id: nextId++, title: req.body.title.trim(), done: false };
  tasks.push(task);
  res.status(201).json(task);
});

app.put("/api/tasks/:id", checkApiKey, (req, res) => {
  const task = tasks.find((t) => t.id === Number(req.params.id));
  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }
  if (req.body.title) task.title = req.body.title;
  if (typeof req.body.done === "boolean") task.done = req.body.done;
  res.json(task);
});

app.delete("/api/tasks/:id", checkApiKey, (req, res) => {
  const index = tasks.findIndex((t) => t.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: "Task not found" });
  }
  tasks.splice(index, 1);
  res.json({ message: "Task deleted" });
});

// ---------- 404 and error handlers (they go last) ----------
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use((err, req, res, next) => {
  console.error("Error:", err.message);
  res.status(500).json({ message: "Something went wrong on the server" });
});

app.listen(PORT, () => {
  console.log(`Server with middleware is running at http://localhost:${PORT}`);
});
