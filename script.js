let current = '0';
let prev = '';
let op = '';
let freshResult = false;

const exprEl = document.getElementById('expr');
const resultEl = document.getElementById('result');

function updateDisplay() {
  resultEl.textContent = current;
  resultEl.style.fontSize = current.length > 10 ? '22px' : current.length > 7 ? '28px' : '36px';
}

function inputNum(n) {
  if (freshResult) { current = n; freshResult = false; }
  else current = current === '0' ? n : current + n;
  updateDisplay();
}

function inputDot() {
  if (freshResult) { current = '0.'; freshResult = false; updateDisplay(); return; }
  if (!current.includes('.')) { current += '.'; updateDisplay(); }
}

function inputOp(o) {
  if (op && !freshResult) calculate(true);
  prev = current;
  op = o;
  freshResult = true;
  const opMap = { '/': '÷', '*': '×', '-': '−', '+': '+' };
  exprEl.textContent = prev + ' ' + opMap[o];
}

function calculate(chaining = false) {
  if (!op || !prev) return;
  const a = parseFloat(prev), b = parseFloat(current);
  let res;
  if (op === '/') res = b === 0 ? 'Error' : a / b;
  else if (op === '*') res = a * b;
  else if (op === '-') res = a - b;
  else if (op === '+') res = a + b;
  const opMap = { '/': '÷', '*': '×', '-': '−', '+': '+' };
  if (!chaining) exprEl.textContent = prev + ' ' + opMap[op] + ' ' + current + ' =';
  current = res === 'Error' ? 'Error' : String(parseFloat(res.toFixed(10)));
  op = '';
  prev = '';
  freshResult = true;
  updateDisplay();
}

function clearAll() {
  current = '0'; prev = ''; op = ''; freshResult = false;
  exprEl.textContent = '';
  updateDisplay();
}

function toggleSign() {
  if (current === '0' || current === 'Error') return;
  current = current.startsWith('-') ? current.slice(1) : '-' + current;
  updateDisplay();
}

function percent() {
  if (current === 'Error') return;
  current = String(parseFloat((parseFloat(current) / 100).toFixed(10)));
  updateDisplay();
}

document.addEventListener('keydown', e => {
  if (e.key >= '0' && e.key <= '9') inputNum(e.key);
  else if (e.key === '.') inputDot();
  else if (e.key === '+') inputOp('+');
  else if (e.key === '-') inputOp('-');
  else if (e.key === '*') inputOp('*');
  else if (e.key === '/') { e.preventDefault(); inputOp('/'); }
  else if (e.key === 'Enter' || e.key === '=') calculate();
  else if (e.key === 'Backspace') {
    if (current.length > 1) current = current.slice(0, -1);
    else current = '0';
    updateDisplay();
}
  else if (e.key === 'Escape') clearAll();
  else if (e.key === '%') percent();
});
