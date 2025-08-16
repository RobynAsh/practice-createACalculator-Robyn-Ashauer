//1. Function for each operation

// Absolute Value
function absoluteValue(value) {
    return Math.abs(value);
}

//Power Calculation
function calculatePower(base, exponent) {
    return  Math.pow (base, exponent);
}

// Square Root
function calculateSquareRoot(num) {
    return Math.sqrt(num);
}

// Maximum and Minimum Finder
function findMax(values) {
    return Math.max(...values);
}

function findMin(nums) {
    return Math.min(...nums);
}

// Random Number Generator
function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Custom Rounding
function customRound(num, decimals) {
    return Number(num.toFixed(decimals));
}

// 2. Test Each Function

//Console Logs
console.log("Absolute Value or -45.67: " + absoluteValue(-45.67));
console.log("5 raised to the power of 3: " + calculatePower(5, 3));
console.log("Square Root of 144: " + calculateSquareRoot(144));
console.log("Max of [3, 78, -12, 0.5, 27]:", findMax([3, 78, -12, 0.5, 27]));
console.log("Min of [3, 78, -12, 0.5, 27]:", findMin([3, 78, -12, 0.5, 27]));
console.log("Random number between 1 and 50:", randomInt(1, 50));
console.log("23.67891 rounded to 2 decimals:", customRound(23.67891, 2));

// 3. Combine into a calculator program
function calculator(operation, ...args) {
  switch (operation) {
    case "absolute":
      return absoluteValue(args[0]);
    case "power":
      return calculatePower(args[0], args[1]);
    case "sqrt":
      return calculateSquareRoot(args[0]);
    case "max":
      return findMax(args[0]);
    case "min":
      return findMin(args[0]);
    case "random":
      return randomInt(args[0], args[1]);
    case "round":
      return customRound(args[0], args[1]);
    default:
      return "Unknown operation";
  }
}

// 4. Test the calculator
console.log("Calculator - Absolute:", calculator("absolute", -45.67));
console.log("Calculator - Power:", calculator("power", 5, 3));
console.log("Calculator - Square Root:", calculator("sqrt", 144));
console.log("Calculator - Max:", calculator("max", [3, 78, -12, 0.5, 27]));
console.log("Calculator - Min:", calculator("min", [3, 78, -12, 0.5, 27]));
console.log("Calculator - Random:", calculator("random", 1, 50));
console.log("Calculator - Round:", calculator("round", 23.67891, 2));