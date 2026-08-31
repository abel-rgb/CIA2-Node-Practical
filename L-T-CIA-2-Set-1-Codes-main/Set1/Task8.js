const fs = require('fs');

/**
 * Saves a task to tasks.txt using an error-first callback pattern.
 * @param {string} task - Description of the task.
 * @param {function} callback - Error-first callback (err, resultMessage).
 */
function saveTaskCallback(task, callback) {
    const entry = `[${new Date().toISOString()}] - ${task}\n`;
    
    fs.appendFile('tasks.txt', entry, 'utf8', (err) => {
        if (err) {
            // Pass error as first argument
            return callback(err, null);
        }
        // Pass result as second argument on success
        callback(null, `Task "${task}" saved successfully via Callback!`);
    });
}

// Function call and error-first callback handling
saveTaskCallback("Callback Task Demonstration", (err, message) => {
    if (err) {
        console.error("Failed to save task:", err.message);
        return;
    }
    console.log("Success:", message);
});

/*
 *OUTPUT:
 Success: Task "Callback Task Demonstration" saved successfully via Callback!
 */