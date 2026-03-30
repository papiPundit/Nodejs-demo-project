console.log("Hello, World!");
console.log("Welcome to JavaScript programming.");
const math = require('./math.js');
console.log(math);

// console.log("The sum of 5 and 3 is: " + math.add(5, 3));
//  console.log("The sum of 5 and 3 is: " + math.sub(5, 3));

const os = require('os');
console.log("Operating System: " + os.cpus().length);