const fs = require('fs').promises;

/**
 * Saves a task to tasks.txt returning a Promise using fs.promises.
 * @param {string} task - Description of the task.
 * @returns {Promise<string>}
 */
function saveTaskPromise(task) {
    const entry = `[${new Date().toISOString()}] - ${task}\n`;
    
    return fs.appendFile('tasks.txt', entry, 'utf8')
        .then(() => {
            return `Promise Resolved: Task "${task}" saved successfully!`;
        });
}

// Calling function with .then() and .catch() promise chain
saveTaskPromise("Promise Task Demonstration")
    .then((successMessage) => {
        console.log(successMessage);
    })
    .catch((error) => {
        console.error("Promise Rejected - Error saving task:", error.message);
    });

/*
 *OUTPUT:
 Promise Resolved: Task "Promise Task Demonstration" saved successfully!
 */