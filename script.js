const value1 = document.getElementById('value1');
const value2 = document.getElementById('value2');
const result = document.getElementById('result');
const calculateButton = document.getElementById('calculateButton');
const selectedOperationText = document.getElementById('selectedOperation');

// Select all 4 operation buttons
const opButtons = document.querySelectorAll('.op-btn');

// This variable will store the math sign the user clicks (+, -, *, /)
let currentOperation = null;

// Track when an operation button is clicked
opButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Save the chosen math sign from the data-op attribute
        currentOperation = button.getAttribute('data-op');
        
        // Show the user what they selected
        selectedOperationText.textContent = `Selected: ${currentOperation}`;
    });
});

calculateButton.addEventListener('click', () => {
    const num1 = parseFloat(value1.value);
    const num2 = parseFloat(value2.value);
    let output;

    if (isNaN(num1) || isNaN(num2)) {
        output = 'Please enter valid numbers.';
    } else if (!currentOperation) {
        output = 'Please select a math operation first.';
    } else {
        switch (currentOperation) {
            case '+':
                output = num1 + num2;
                break;
            case '-':
                output = num1 - num2;
                break;
            case '*':
                output = num1 * num2;
                break;
            case '/':
                output = num2 === 0 ? 'Cannot divide by zero' : num1 / num2;
                break;
        }
    }

    result.textContent = `Result: ${output}`;
});
