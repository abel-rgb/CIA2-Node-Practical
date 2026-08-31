// Task 9: Timers & Global Objects Implementation

// 1. setTimeout: Trigger a reminder message after 5 seconds (5000ms)
const reminderTimer = setTimeout(() => {
    console.log("\n[Reminder]: Review your tasks!");
}, 5000);

// 2. setInterval: Print status count every 3 seconds (3000ms)
let loggedCount = 0;

const intervalId = setInterval(() => {
    loggedCount++;
    console.log(`[Interval Check]: Logged ${loggedCount} task check(s) so far.`);
}, 3000);

// 3. clearInterval: Stop interval execution after 15 seconds (15000ms)
setTimeout(() => {
    clearInterval(intervalId);
    console.log("[Timer Finished]: Stopped task check interval after 15 seconds.");
}, 15000);

/*
 *OUTPUT
 [Interval Check]: Logged 1 task check(s) so far.

[Reminder]: Review your tasks!
[Interval Check]: Logged 2 task check(s) so far.
[Interval Check]: Logged 3 task check(s) so far.
[Interval Check]: Logged 4 task check(s) so far.
[Timer Finished]: Stopped task check interval after 15 seconds.
 */