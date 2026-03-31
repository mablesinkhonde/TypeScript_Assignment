README.md
# Task Manager Application (TypeScript)

## Project Overview
This is a simple Task Manager application developed using TypeScript.  
The application demonstrates the use of TypeScript classes, objects, methods, arrays, and Object-Oriented Programming (OOP) concepts.

The system allows users to:
- Add tasks
- Retrieve tasks by ID
- Mark tasks as complete
- Display all tasks

---

## Features
- Create tasks with:
  - ID
  - Title
  - Description
  - Completion status
- Add tasks to the task manager
- Search tasks by ID
- Mark tasks as completed
- Display all tasks and their statuses

---

## Technologies Used
- TypeScript
- Node.js
- Console-based output

---

## Project Structure

taskManager.ts

Contains:
- Task class
- TaskManager class
- Demonstration code

---

## Classes

### Task Class
Represents an individual task.

#### Properties
| Property | Type | Description |
|----------|------|-------------|
| id | number | Unique task ID |
| title | string | Task title |
| description | string | Task description |
| completed | boolean | Completion status |

---

### TaskManager Class
Manages all tasks.

#### Methods
| Method | Description |
|--------|-------------|
| addTask(task: Task) | Adds a new task |
| getTaskById(id: number) | Returns a task by ID |
| markTaskComplete(id: number) | Marks a task as completed |
| listAllTasks() | Displays all tasks |

---

## How to Run the Project

### 1. Install TypeScript
Open terminal and run:

```bash
npm install -g typescript
2. Compile TypeScript File
tsc taskManager.ts

This generates:

taskManager.js
3. Run the Application
node taskManager.js
Example Output
Task "Study TypeScript" added.
Task "Build Project" added.
Task "Submit Assignment" added.

All Tasks:
ID: 1 | Title: Study TypeScript | Completed: false
ID: 2 | Title: Build Project | Completed: false
ID: 3 | Title: Submit Assignment | Completed: false

Task "Build Project" marked as completed.
Task "Submit Assignment" marked as completed.

All Tasks:
ID: 1 | Title: Study TypeScript | Completed: false
ID: 2 | Title: Build Project | Completed: true
ID: 3 | Title: Submit Assignment | Completed: true
Learning Outcomes

Through this project, I learned:

TypeScript syntax
Creating and using classes
Object-Oriented Programming concepts
Arrays and methods
Working with TypeScript compilation
Managing application logic using TypeScript
Author

Developed by Mable Sinkhonde