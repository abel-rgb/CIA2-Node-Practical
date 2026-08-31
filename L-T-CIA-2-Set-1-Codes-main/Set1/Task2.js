/*
 * Task 2 - Node.js Architecture Explanation:
 * - V8 Engine: Google's C++ open-source engine that parses and executes JavaScript 
 *   code by compiling it directly into machine code on a single thread.
 * - libuv: A multi-platform C library that handles asynchronous, non-blocking I/O operations 
 *   (like file system access, network requests, and timers) via a thread pool and Event Loop.
 * - Interaction: V8 executes synchronous JavaScript code on the call stack. When an async operation 
 *   like `fs.readFile` is called, Node delegates the task to libuv. libuv processes the task in the background 
 *   and pushes its callback to the event queue. Once V8 clears the call stack, the Event Loop sends the 
 *   callback to V8 to be executed.
 */

const fs = require('fs');

// Non-blocking behavior demonstration
console.log("Initiating non-blocking file read...");

fs.readFile('tasks.txt', 'utf8', (err, data) => {
    if (err) {
        console.log("[Async Callback]: tasks.txt does not exist yet or cannot be read.");
        return;
    }
    console.log("[Async Callback]: File Contents:\n" + data);
});

// This line executes immediately on the main V8 thread before libuv finishes reading the file
console.log("[Main Thread]: This message prints BEFORE the file's contents are logged!");

/*
 *OUTPUT:
 Initiating non-blocking file read...
[Main Thread]: This message prints BEFORE the file's contents are logged!
[Async Callback]: File Contents:
Initial task 
 */