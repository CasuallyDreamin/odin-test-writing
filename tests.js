import funcs from "./functions.js";

function testCapitalize() {
  console.assert(funcs.capitalize("hello") === "Hello", 'Test Case 1 Failed');
  console.assert(funcs.capitalize("world") === "World", 'Test Case 2 Failed');
  console.assert(funcs.capitalize("javaScript") === "JavaScript", 'Test Case 3 Failed');
  console.assert(funcs.capitalize("") === "", 'Test Case 4 Failed');
  console.log("All test cases for capitalize passed!");
}

function testReverseString() {
  console.assert(funcs.reverseString("hello") === "olleh", 'Test Case 1 Failed');
  console.assert(funcs.reverseString("world") === "dlrow", 'Test Case 2 Failed');
  console.assert(funcs.reverseString("JavaScript") === "tpircSavaJ", 'Test Case 3 Failed');
  console.assert(funcs.reverseString("") === "", 'Test Case 4 Failed');
  console.log("All test cases for reverseString passed!");
}

function testCalculator() {
  const calculator = funcs.calcultor();
  console.assert(calculator.add(2, 3) === 5, 'Add Test Case Failed');
  console.assert(calculator.subtract(5, 3) === 2, 'Subtract Test Case Failed');
  console.assert(calculator.multiply(4, 3) === 12, 'Multiply Test Case Failed');
  console.assert(calculator.divide(10, 2) === 5, 'Divide Test Case Failed');
  console.assert(calculator.divide(10, 0) === 'Error: Division by zero', 'Divide by Zero Test Case Failed');
  console.log("All test cases for calculator passed!");
}

function testCeasarCipher() {
  console.assert(funcs.caesarCipher("abc", 1) === "bcd", 'Test Case 1 Failed');
  console.assert(funcs.caesarCipher("xyz", 2) === "zab", 'Test Case 2 Failed');
  console.assert(funcs.caesarCipher("Hello, World!", 3) === "Khoor, Zruog!", 'Test Case 3 Failed');
  console.assert(funcs.caesarCipher("ABC", 25) === "ZAB", 'Test Case 4 Failed');
  console.log("All test cases for caesarCipher passed!");
}

function testAnalyzeArray() {
  let result = funcs.analyzeArray([1, 2, 3, 4, 5]);
  console.assert(result.average === 3, 'Test Case 1 Failed');
  console.assert(result.min === 1, 'Test Case 1 Failed');
  console.assert(result.max === 5, 'Test Case 1 Failed');
  console.assert(result.length === 5, 'Test Case 1 Failed');

  result = funcs.analyzeArray([-10, 0, 10, 20]);
  console.assert(result.average === 5, 'Test Case 2 Failed');
  console.assert(result.min === -10, 'Test Case 2 Failed');
  console.assert(result.max === 20, 'Test Case 2 Failed');
  console.assert(result.length === 4, 'Test Case 2 Failed');

  result = funcs.analyzeArray([42]);
  console.assert(result.average === 42, 'Test Case 3 Failed');
  console.assert(result.min === 42, 'Test Case 3 Failed');
  console.assert(result.max === 42, 'Test Case 3 Failed');
  console.assert(result.length === 1, 'Test Case 3 Failed');

  result = funcs.analyzeArray([]);
  console.assert(Object.keys(result).length === 0, 'Test Case 4 Failed');

  console.log("All test cases for analyzeArray passed!");
}

testCalculator();
testCapitalize();
testReverseString();
testCeasarCipher();
testAnalyzeArray();