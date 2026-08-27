const fs = require("fs");

function saveTaskPromise(task) {
    return fs.promises.appendFile("Set1/tasks.txt", task + "\n");
}

saveTaskPromise("Complete Promise assignment")
    .then(() => {
        console.log("Task saved successfully.");
    })
    .catch((err) => {
        console.log("Failed to save task:", err.message);
    });

// Expected Output:
// Task saved successfully.