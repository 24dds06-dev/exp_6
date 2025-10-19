// Import readline module to interact with command line
const readline = require('readline');

// Create interface for input and output
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Function to perform calculations
function calculate(num1, num2, operator) {
  switch (operator) {
    case '+':
      return num1 + num2;
    case '-':
      return num1 - num2;
    case '*':
      return num1 * num2;
    case '/':
      if (num2 === 0) return 'Error: Division by zero!';
      return num1 / num2;
    default:
      return 'Invalid operator!';
  }
}

// Ask user for input
rl.question('Enter first number: ', (first) => {
  const num1 = parseFloat(first);

  rl.question('Enter operator (+, -, *, /): ', (op) => {
    const operator = op;

    rl.question('Enter second number: ', (second) => {
      const num2 = parseFloat(second);

      // Perform calculation
      const result = calculate(num1, num2, operator);

      console.log(`Result: ${result}`);
      rl.close();
    });
  });
});
