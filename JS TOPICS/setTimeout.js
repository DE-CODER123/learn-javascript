//setTimeout() = function that in JS that allows you to  schedule the execution of a function after a specified delay (in milliseconds).

// setTimeout(callback, delay)

// function sayHello() {
//     console.log("Hello, World!");
// }
// setTimeout(sayHello, 2000); // Calls sayHello after 2 seconds

// setTimeout(() => alert("Hello"), 5000)

// clearTimeout(timeoutId) = cancel a timeout befores it triggers

// const timeoutID = setTimeout(() => alert("Hello"), 5000)

// clearTimeout(timeoutID); // nothing shows after 5 seconds

// function startTimer(){
//     setTimeout(() => alert("Hello World"), 3000)
// }
// function endTimer(){
//     const timeoutID = setTimeout(() => alert("Hello World"), 3000);
//     clearTimeout(timeoutID); // Cancels the timer
//     alert("Timer cancelled");
// }