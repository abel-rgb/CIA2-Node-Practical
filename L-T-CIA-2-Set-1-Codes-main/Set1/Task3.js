/*
 * Task 3 - Documentation Reference:
 * Referenced Page: https://nodejs.org/api/fs.html (File System Module Documentation)
 * 
 * Exact method names used from 'fs' module across this script:
 * 1. fs.readFile(path[, options], callback)
 * 2. fs.appendFile(path, data[, options], callback)
 * 3. fs.promises.appendFile(path, data[, options])
 */

const fs = require('fs');

// Adapted from Node.js 'fs.readFile' documentation example
fs.readFile('tasks.txt', 'utf8', (err, data) => {
    if (err) {
        if (err.code === 'ENOENT') {
            console.log("tasks.txt not found. A new file will be created when a task is saved.");
            return;
        }
        console.error("Error reading tasks.txt:", err);
        return;
    }
    console.log("--- tasks.txt Contents ---");
    console.log(data);
});

/*
 *OUTPUT:
 --- tasks.txt Contents ---
Initial task
 */