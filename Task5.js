const task = process.argv[2];

if (!task) {
    console.log("Please provide a task.");
    process.exit(1);
}

console.log("Task:", task);
console.log("Save this task? (y/n)");

process.stdin.setEncoding("utf8");

process.stdin.once("data", (input) => {
    const answer = input.trim().toLowerCase();

    if (answer === "y") {
        console.log("Task saved:", task);
    } else if (answer === "n") {
        console.log("Task not saved.");
    } else {
        console.log("Invalid response.");
    }

    process.exit();
});

// Expected Output:
// Task: Complete Node.js assignment
// Save this task? (y/n)
// y
// Task saved: Complete Node.js assignment