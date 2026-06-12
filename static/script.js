// Basic calculator logic – all client-side

const display = document.getElementById('display');
let currentInput = '';
let previousInput = '';
let operator = '';
let shouldResetDisplay = false;

function updateDisplay(value) {
  display.textContent = value || '0';
}

function handleNumber(value) {
  if (shouldResetDisplay) {
    currentInput = value;
    shouldResetDisplay = false;
  } else {
    if (value === '.' && currentInput.includes('.')) return;
    currentInput += value;
  }
  updateDisplay(currentInput);
}

function handleOperator(op) {
  if (operator && !shouldResetDisplay) {
    compute();
  }
  previousInput = currentInput;
  operator = op;
  shouldResetDisplay = true;
}

function compute() {
  const prev = parseFloat(previousInput);
  const curr = parseFloat(currentInput);
  if (isNaN(prev) || isNaN(curr)) return;

  let result;
  switch (operator) {
    case 'add':
      result = prev + curr;
      break;
    case 'subtract':
      result = prev - curr;
      break;
    case 'multiply':
      result = prev * curr;
      break;
    case 'divide':
      result = curr !== 0 ? prev / curr : 'Error';
      break;
    case 'percent':
      result = prev * (curr / 100);
      break;
    default:
      return;
  }

  currentInput = String(result);
  operator = '';
  previousInput = '';
  shouldResetDisplay = true;
  updateDisplay(currentInput);
}

function handleEquals() {
  if (!operator) return;
  compute();
}

function clearAll() {
  currentInput = '';
  previousInput = '';
  operator = '';
  shouldResetDisplay = false;
  updateDisplay('0');
}

// Event listeners
const buttons = document.querySelectorAll('button');
buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.dataset.value;
    const action = button.dataset.action;

    if (value !== undefined) {
      handleNumber(value);
    } else if (action === 'clear') {
      clearAll();
    } else if (action === 'equals') {
      handleEquals();
    } else if (action === 'add' || action === 'subtract' || action === 'multiply' || action === 'divide' || action === 'percent') {
      handleOperator(action);
    }
  });
});

// Keyboard support
document.addEventListener('keydown', (e) => {
  const key = e.key;
  if (key >= '0' && key <= '9' || key === '.') {
    e.preventDefault();
    handleNumber(key);
  } else if (key === 'Enter' || key === '=') {
    e.preventDefault();
    handleEquals();
  } else if (key === 'Escape' || key === 'c' || key === 'C') {
    e.preventDefault();
    clearAll();
  } else if (key === '+' || key === '-' || key === '*' || key === '/') {
    e.preventDefault();
    const map = { '+': 'add', '-': 'subtract', '*': 'multiply', '/': 'divide' };
    handleOperator(map[key]);
  }
});
