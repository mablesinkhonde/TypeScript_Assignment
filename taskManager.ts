// Task class
class Task {
    id: number;
    title: string;
    description: string;
    completed: boolean;

    constructor(id: number, title: string, description: string) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.completed = false; // default is not completed
    }
}

// TaskManager class
class TaskManager {
    private tasks: Task[] = [];

    // Add a task
    addTask(task: Task): void {
        this.tasks.push(task);
        console.log(`Task "${task.title}" added.`);
    }

    // Get task by ID
    getTaskById(id: number): Task | undefined {
        return this.tasks.find(task => task.id === id);
    }

    // Mark task as complete
    markTaskComplete(id: number): void {
        const task = this.getTaskById(id);
        if (task) {
            task.completed = true;
            console.log(`Task "${task.title}" marked as completed.`);
        } else {
            console.log("Task not found.");
        }
    }

    // List all tasks
    listAllTasks(): void {
        console.log("\nAll Tasks:");
        this.tasks.forEach(task => {
            console.log(
                `ID: ${task.id} | Title: ${task.title} | Completed: ${task.completed}`
            );
        });
    }
}

// ===============================
// Demonstration (Main Program)
// ===============================

const manager = new TaskManager();

// Adding tasks
const task1 = new Task(1, "Study TypeScript", "Read and practice TS basics");
const task2 = new Task(2, "Build Project", "Create Task Manager app");
const task3 = new Task(3, "Submit Assignment", "Upload to Slack");

manager.addTask(task1);
manager.addTask(task2);
manager.addTask(task3);

// List all tasks
manager.listAllTasks();

// Mark some tasks as complete
manager.markTaskComplete(2);
manager.markTaskComplete(3);

// List all tasks again to verify
manager.listAllTasks();