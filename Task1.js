// If-Else Statment
// Task 01 : Write a Program to check if a number is Positive , Negative or Zero and log the result to the console

function checkNumber(num) {
  if (num > 0) {
    console.log(`The ${num} is Positive .`);
  } else if (num < 0) {
    console.log(`The ${num} is Negative .`);
  } else {
    console.log(`The ${num} is Zero .`);
  }
}

checkNumber(5);
