// Simple Calculator JS
const exprEl = document.getElementById('expr');
const keys = document.querySelectorAll('.keys button');

let expr = ''; // current expression

function updateScreen() {
  exprEl.textContent = expr === '' ? '0' : expr;
}

function safeEval(s) {
  // replace × ÷ signs with JS operators
  s = s.replace(/×/g, '*').replace(/÷/g, '/');
  // basic safety: allow only digits, operators, parentheses, dot, percent and whitespace
  if (/[^0-9+\-*/().% ]/.test(s)) throw new Error('Invalid input');
  // handle percent: 50% -> (50/100)
  s = s.replace(/(\d+(\.\d+)?)%/g, '($1/100)');
  // evaluate
  // eslint-disable-next-line no-new-func
  return Function(`return (${s})`)();
}

keys.forEach(btn => {
  btn.addEventListener('click', () => {
    const val = btn.getAttribute('data-value');
    const action = btn.getAttribute('data-action');

    if (val) {
      expr += val;
      updateScreen();
      return;
    }

    if (action === 'clear') {
      expr = '';
      updateScreen();
      return;
    }

    if (action === 'back') {
      expr = expr.slice(0, -1);
      updateScreen();
      return;
    }

    if (action === 'percent') {
      expr += '%';
      updateScreen();
      return;
    }

    if (action === 'equals') {
      try {
        const result = safeEval(expr || '0');
        expr = String(result);
        updateScreen();
      } catch (e) {
        exprEl.textContent = 'Error';
        expr = '';
      }
      return;
    }
  });
});

// Keyboard support
document.addEventListener('keydown', (e) => {
  const k = e.key;
  if ((/^[0-9+\-*/().%]$/).test(k)) {
    expr += k;
    updateScreen();
  } else if (k === 'Enter') {
    e.preventDefault();
    try {
      const result = safeEval(expr || '0');
      expr = String(result);
      updateScreen();
    } catch {
      exprEl.textContent = 'Error';
      expr = '';
    }
  } else if (k === 'Backspace') {
    expr = expr.slice(0, -1);
    updateScreen();
  } else if (k.toLowerCase() === 'c') {
    expr = '';
    updateScreen();
  }
});

// init
updateScreen();
