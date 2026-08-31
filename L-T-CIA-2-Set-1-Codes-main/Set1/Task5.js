const fs = require('fs');

// Extract task description from command line arguments
const taskDescription = process.argv[2];

if (!taskDescription) {
    console.log("Error: Please provide a task description.");
    console.log("Usage: node logger.js \"Your Task Description\"");
} else {
    console.log(`Task Received: "${taskDescription}"`);
    
    // Prompt confirmation using process.stdout and process.stdin
    process.stdout.write(`Do you want to save this task to tasks.txt? (y/n): `);

    process.stdin.setEncoding('utf8');
    process.stdin.once('data', (input) => {
        const choice = input.trim().toLowerCase();

        if (choice === 'y' || choice === 'yes') {
            const entry = `[${new Date().toISOString()}] - ${taskDescription}\n`;
            fs.appendFile('tasks.txt', entry, (err) => {
                if (err) throw err;
                console.log("Task successfully saved to tasks.txt!");
                process.exit(0);
            });
        } else {
            console.log("Save cancelled. Task was not saved.");
            process.exit(0);
        }
    });
}

/*
 *OUTPUT:
 * node task5.js "Buy Groceries"
Task Received: "Buy Groceries"
Do you want to save this task to tasks.txt? (y/n): y
Task successfully saved to tasks.txt!
 */