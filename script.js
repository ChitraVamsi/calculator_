/* ── State ── */
let expression = '';
let justCalculated = false;

const expressionEl = document.getElementById('expression');
const resultEl     = document.getElementById('result');

/* ── Arithmetic ── */
function add(a, b)      { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) {
  if (b === 0) throw new Error('Cannot divide by zero');
  return a / b;
}

/* ── Display helpers ── */
function toDisplay(str) {
  return str.replace(/\*/g, '×').replace(/\//g, '÷').replace(/-/g, '−');
}

function updateDisplay(main, sub) {
  resultEl.textContent     = main;
  expressionEl.textContent = sub !== undefined ? sub : toDisplay(expression);
}

/* ── Evaluate using operator precedence ── */
function evaluate(expr) {
  const tokens = expr.match(/(-?\d+(\.\d*)?)|([+\-*/])/g);
  if (!tokens) return NaN;

  const nums = [];
  const ops  = [];
  const prec = { '+': 1, '-': 1, '*': 2, '/': 2 };

  const applyTop = () => {
    const b  = nums.pop();
    const a  = nums.pop();
    const op = ops.pop();
    if (op === '+') nums.push(add(a, b));
    else if (op === '-') nums.push(subtract(a, b));
    else if (op === '*') nums.push(multiply(a, b));
    else if (op === '/') nums.push(divide(a, b));
  };

  for (const token of tokens) {
    if (!isNaN(token)) {
      nums.push(parseFloat(token));
    } else {
      while (ops.length && prec[ops.at(-1)] >= prec[token]) applyTop();
      ops.push(token);
    }
  }
  while (ops.length) applyTop();
  return nums[0];
}

/* ── Input handlers ── */
function inputNumber(digit) {
  if (justCalculated) {
    expression     = '';
    justCalculated = false;
  }
  expression += digit;
  updateDisplay(toDisplay(expression));
}

function inputOperator(op) {
  justCalculated = false;
  if (expression === '' && op !== '-') return;
  const last = expression.slice(-1);
  if (['+', '-', '*', '/'].includes(last)) {
    expression = expression.slice(0, -1);
  }
  expression += op;
  updateDisplay(toDisplay(expression));
}

function inputDot() {
  if (justCalculated) { expression = '0'; justCalculated = false; }
  const parts = expression.split(/[+\-*/]/);
  if (parts.at(-1).includes('.')) return;
  if (parts.at(-1) === '') expression += '0';
  expression += '.';
  updateDisplay(toDisplay(expression));
}

function clearAll() {
  expression     = '';
  justCalculated = false;
  updateDisplay('0', '');
}

function deleteLast() {
  if (justCalculated) { clearAll(); return; }
  expression = expression.slice(0, -1);
  updateDisplay(toDisplay(expression) || '0');
}

function calculate() {
  if (!expression || ['+', '-', '*', '/'].includes(expression.slice(-1))) return;
  try {
    expressionEl.textContent = toDisplay(expression) + ' =';
    const raw    = evaluate(expression);
    const result = parseFloat(raw.toFixed(10));
    const display = Number.isInteger(result)
      ? String(result)
      : String(result);
    resultEl.textContent = display;
    expression     = String(result);
    justCalculated = true;
  } catch (err) {
    updateDisplay(err.message, toDisplay(expression) + ' =');
    expression     = '';
    justCalculated = false;
  }
}

/* ── Keyboard support ── */
document.addEventListener('keydown', e => {
  if (e.key >= '0' && e.key <= '9') inputNumber(e.key);
  else if (e.key === '.')                            inputDot();
  else if (e.key === '+')                            inputOperator('+');
  else if (e.key === '-')                            inputOperator('-');
  else if (e.key === '*')                            inputOperator('*');
  else if (e.key === '/') { e.preventDefault();      inputOperator('/'); }
  else if (e.key === 'Enter' || e.key === '=')       calculate();
  else if (e.key === 'Backspace')                    deleteLast();
  else if (e.key === 'Escape')                       clearAll();
});