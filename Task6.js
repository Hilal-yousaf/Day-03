// Conditionl ternary Operator
// Task 04 : Write a Program that uses the Ternary Operator to Check if a Number is Even or Odd and log the result to the console

function checkEvenOdd (number) {
    let result = (number % 2 === 0) ? "Even" : "Odd"
    console.log(`The ${number} is ${result}`);

    
}

checkEvenOdd (10) ;
