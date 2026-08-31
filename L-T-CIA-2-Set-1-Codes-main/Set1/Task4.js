/*
 * REPL Testing Steps:
 * $ node
 * > const timestamp = new Date().toISOString();
 * > console.log(timestamp);
 * '2026-08-30T14:15:24.101Z'
 * > .exit
 */

// Function moved from REPL into logger.js
function getFormattedTimestamp() {
    return new Date().toISOString();
}

function logTaskWithTimestamp(taskDescription) {
    const formattedEntry = `[${getFormattedTimestamp()}] - ${taskDescription}`;
    console.log("Logged Task:", formattedEntry);
    return formattedEntry;
}

logTaskWithTimestamp("Review REPL timestamp functionality");

/*
 *OUTPUT:
 * Logged Task: [2026-08-30T14:15:47.115Z] - Review REPL timestamp functionality
 */