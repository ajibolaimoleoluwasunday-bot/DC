let display = document.getElementById('display');
let currentInput = '';

document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;

        if (button.classList.contains('number') || button.classList.contains('operator') || button.classList.contains('decimal')) {
            currentInput += value;
            display.value = currentInput;
        } else if (button.classList.contains('function')) {
            handleFunction(value);
        } else if (button.classList.contains('clear')) {
            currentInput = '';
            display.value = '';
        } else if (button.classList.contains('backspace')) {
            currentInput = currentInput.slice(0, -1);
            display.value = currentInput;
        } else if (button.classList.contains('equals')) {
            try {
                let result = evaluateExpression(currentInput);
                display.value = result;
                currentInput = result.toString();
            } catch (error) {
                display.value = 'Error';
                currentInput = '';
            }
        }
    });
});

function handleFunction(func) {
    switch (func) {
        case 'sin':
            currentInput += 'Math.sin(';
            break;
        case 'cos':
            currentInput += 'Math.cos(';
            break;
        case 'tan':
            currentInput += 'Math.tan(';
            break;
        case 'log':
            currentInput += 'Math.log10(';
            break;
        case 'ln':
            currentInput += 'Math.log(';
            break;
        case 'sqrt':
            currentInput += 'Math.sqrt(';
            break;
        case '^':
            currentInput += '**';
            break;
        case 'pi':
            currentInput += 'Math.PI';
            break;
        case 'e':
            currentInput += 'Math.E';
            break;
    }
    display.value = currentInput;
}

function evaluateExpression(expr) {
    // Replace Math functions with eval-safe versions
    expr = expr.replace(/Math\.sin\(/g, 'Math.sin(');
    expr = expr.replace(/Math\.cos\(/g, 'Math.cos(');
    expr = expr.replace(/Math\.tan\(/g, 'Math.tan(');
    expr = expr.replace(/Math\.log10\(/g, 'Math.log10(');
    expr = expr.replace(/Math\.log\(/g, 'Math.log(');
    expr = expr.replace(/Math\.sqrt\(/g, 'Math.sqrt(');
    expr = expr.replace(/Math\.PI/g, 'Math.PI');
    expr = expr.replace(/Math\.E/g, 'Math.E');

    // Use Function constructor for safer eval
    return Function('"use strict"; return (' + expr + ')')();
}
