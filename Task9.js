const fs = require("fs");

console.log("Task Logger Started");

setTimeout(() => {
    console.log("Reminder: review your tasks");
}, 5000);

const interval = setInterval(() => {
    fs.readFile("Set1/tasks.txt", "utf8", (err, data) => {
        if (err) {
            console.log("Number of tasks: 0");
            return;
        }

        const tasks = data
            .split("\n")
            .filter(task => task.trim() !== "");

        console.log("Number of tasks:", tasks.length);
    });
}, 3000);

setTimeout(() => {
    clearInterval(interval);
    console.log("Task monitoring stopped.");
}, 15000);

// Expected Output:
// Task Logger Started
// Number of tasks: 3
// Reminder: review your tasks
// Number of tasks: 3
// Number of tasks: 3
// Number of tasks: 3
// Task monitoring stopped.