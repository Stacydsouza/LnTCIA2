const fs = require("fs");

/*
Official documentation referenced:
Node.js File System (fs) documentation

Method used:
fs.readFile()
*/

fs.readFile("tasks.txt", "utf8", (err, data) => {
    if (err) {
        console.log("Error reading tasks.txt:", err.message);
        return;
    }

    console.log("Tasks:");
    console.log(data);
});

// Expected Output:
// Tasks:
// Complete Node.js assignment
// Study asynchronous JavaScript