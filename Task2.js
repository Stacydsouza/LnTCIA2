/*
V8 is the JavaScript engine used by Node.js to execute JavaScript code.
libuv provides the event loop and handles asynchronous operations such
as file system I/O. V8 executes the JavaScript while libuv allows I/O
operations to happen asynchronously without blocking the main thread.
*/

const fs = require("fs");

fs.readFile("tasks.txt", "utf8", (err, data) => {
    if (err) {
        console.log("Error:", err.message);
        return;
    }

    console.log("File contents:");
    console.log(data);
});

console.log("This message prints immediately.");

// Expected Output:
// This message prints immediately.
// File contents:
// Complete Node.js assignment
// Study asynchronous JavaScript