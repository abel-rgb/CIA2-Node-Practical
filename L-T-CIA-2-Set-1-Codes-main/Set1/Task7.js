/*
 * Task 7 - Debugging Process & Bug Fix:
 * 
 * INTRODUCED BUG:
 * const taskMessage = "Complete Debugging Task";
 * console.log(taskMesage); // ReferenceError: taskMesage is not defined
 * 
 * HOW IT WAS FOUND:
 * Executed `node --inspect-brk logger.js` and connected via Chrome DevTools (chrome://inspect).
 * Set a breakpoint on line 10. The debugger paused at the statement and highlighted that 
 * `taskMesage` was undefined due to a typo (missing 's').
 * 
 * BUG FIX: Corrected variable name from `taskMesage` to `taskMessage`.
 */

const taskMessage = "Complete Debugging Task";
console.log("Fixed Output:", taskMessage);

/*
 OUTPUT:
 Fixed Output: Complete Debugging Task
 */