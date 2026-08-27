const isEven = require("./modules/isEven");
const logger = require("./modules/logger");

logger("Custom module demonstration started.");

const numbers = [4, 7, 10, 13];

numbers.forEach((number) => {
    console.log(`${number} is ${isEven(number) ? "Even" : "Odd"}`);
});

logger("Custom module demonstration completed.");
