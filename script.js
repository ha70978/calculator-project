// Get display element
const display = document.getElementById('display');

// Get all buttons
const buttons = document.querySelectorAll('.btn');

// Attach click event to each button
buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.getAttribute('data-value');

        if (value === 'C') {
            // Clear display
            display.value = '';
        } else if (value === '=') {
            // Calculate the expression
            try {
                // eval handles + - * / % and decimals
                display.value = eval(display.value);
            } catch (error) {
                display.value = 'Error';
            }
        } else {
            // Append pressed button value to display
            display.value += value;
        }
    });
});
