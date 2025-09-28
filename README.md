# Kaiburr_task1
# Task Manager API

A simple RESTful API to manage and execute tasks. Each task contains a shell command that can be run on the server, with execution logs stored in memory.

---

## Features

- Create, read, update, and delete tasks (CRUD)
- Search tasks by name
- Execute shell commands for a task and log outputs
- Simple in-memory storage (no database required)
- Easy to test with Postman

---

## Technology Stack

- Node.js
- Express.js
- Body-parser
- Child process (`exec`) for command execution

---

## Installation & Setup

1. Clone the repository or save `server.js` to your project folder.
2. Install dependencies:
   ```bash
   npm init -y
   npm install express body-parser
