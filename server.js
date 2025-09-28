const express = require("express");
const bodyParser = require("body-parser");
const { exec } = require("child_process");

const app = express();
app.use(bodyParser.json());

// Initial tasks as an array
const tasks = [
  {
    id: "123",
    name: "John Smith",
    owner: "Smith",
    command: "echo Hello World!",
    taskExecutions: []
  },
  {
    id: "124",
    name: "Data Backup",
    owner: "Admin",
    command: "echo Backing up database...",
    taskExecutions: []
  },
  {
    id: "125",
    name: "Cleanup Logs",
    owner: "Ops Team",
    command: "echo Cleaning logs older than 7 days...",
    taskExecutions: []
  },
  {
    id: "126",
    name: "Deploy Web App",
    owner: "DevOps",
    command: "echo Deploying latest version of the web app...",
    taskExecutions: []
  },
  {
    id: "127",
    name: "Generate Report",
    owner: "Analytics",
    command: "echo Generating daily analytics report...",
    taskExecutions: []
  },
  {
    id: "128",
    name: "System Health Check",
    owner: "Admin",
    command: "echo Checking system health and uptime...",
    taskExecutions: []
  },
  {
    id: "129",
    name: "Restart Services",
    owner: "Ops Team",
    command: "echo Restarting critical backend services...",
    taskExecutions: []
  },
  {
    id: "130",
    name: "Clear Cache",
    owner: "DevOps",
    command: "echo Clearing application cache for performance boost...",
    taskExecutions: []
  },
  {
    id: "131",
    name: "Send Notifications",
    owner: "Notification Service",
    command: "echo Sending out email notifications to users...",
    taskExecutions: []
  },
  {
    id: "132",
    name: "Generate Monthly Report",
    owner: "Analytics",
    command: "echo Generating monthly business report...",
    taskExecutions: []
  }
];

// Root route
app.get("/", (req, res) => {
  res.send("Welcome to Task Manager API! Use /tasks to get started.");
});

// GET /tasks -> get all tasks
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

// GET /tasks/:id -> get one task by ID
app.get("/tasks/:id", (req, res) => {
  const task = tasks.find(t => t.id === req.params.id);
  if (!task) return res.status(404).send("Task not found");
  res.json(task);
});

// PUT /tasks -> create or update task
app.put("/tasks", (req, res) => {
  const { id, name, owner, command } = req.body;
  if (!id) return res.status(400).send("Task id is required");

  const existingIndex = tasks.findIndex(t => t.id === id);

  const task = {
    id,
    name,
    owner,
    command,
    taskExecutions: existingIndex !== -1 ? tasks[existingIndex].taskExecutions : []
  };

  if (existingIndex !== -1) {
    tasks[existingIndex] = task; // update existing
  } else {
    tasks.push(task); // add new
  }

  res.send("Saved");
});

// DELETE /tasks/:id -> delete a task
app.delete("/tasks/:id", (req, res) => {
  const index = tasks.findIndex(t => t.id === req.params.id);
  if (index === -1) return res.status(404).send("Task not found");

  tasks.splice(index, 1);
  res.send("Deleted");
});

// GET /tasks/search?name=...
app.get("/tasks/search", (req, res) => {
  const q = req.query.name?.toLowerCase();
  if (!q) return res.status(400).send("Missing name parameter");

  const found = tasks.filter(
    t => t.name && t.name.toLowerCase().includes(q)
  );

  if (found.length === 0) return res.status(404).send("No tasks found");
  res.json(found);
});

// PUT /tasks/:id/executions -> run command
app.put("/tasks/:id/executions", (req, res) => {
  const task = tasks.find(t => t.id === req.params.id);
  if (!task) return res.status(404).send("Task not found");

  exec(task.command, (error, stdout, stderr) => {
    if (error) {
      return res.status(500).send(`Execution error: ${error.message}`);
    }

    const execResult = {
      timestamp: new Date(),
      stdout: stdout.trim(),
      stderr: stderr.trim()
    };

    task.taskExecutions.push(execResult);
    res.json(execResult);
  });
});

const PORT = 8080;
app.listen(PORT, () => {
  console.log(`Task Manager API running on http://localhost:${PORT}`);
});
