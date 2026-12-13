let starter = 0;
let restarter = '';
let holder = null;
let shouldResetDisplay = false;

const buttons = document.querySelectorAll('.btn');
const solutions = document.getElementById('Solution');

function applyOperator(op, left, right) {
  if (op === '+') return left + right;
  if (op === '-') return left - right;
  if (op === 'x' || op === 'X' || op === '*') return left * right;
  if (op === '÷' || op === '/') return right === 0 ? NaN : left / right;
  return right;
}

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    const clickedvalue = button.textContent.trim();
    const operatorAttr = button.dataset.operator;
    const numberAttr = button.dataset.number;
    let currentdisplay = solutions.textContent;

    if (clickedvalue === 'C') {
      starter = 0;
      restarter = '';
      holder = null;
      shouldResetDisplay = false;
      solutions.textContent = '';
      return;
    }

    if (clickedvalue === 'CE') {
      solutions.textContent = '';
      shouldResetDisplay = false;
      return;
    }

    if (clickedvalue === 'DEL') {
      if (shouldResetDisplay) {
        solutions.textContent = '';
        shouldResetDisplay = false;
      } else {
        solutions.textContent = currentdisplay.slice(0, -1);
      }
      return;
    }

    if (clickedvalue === '0' && currentdisplay === '0') {
      return;
    }

    if (clickedvalue === '.' && currentdisplay === '') {
      solutions.textContent = '0.';
      return;
    }

    if (clickedvalue === '.' && currentdisplay.includes('.')) {
      return;
    }

    if (clickedvalue === '+/-') {
      solutions.textContent = String((parseFloat(currentdisplay) || 0) * -1);
      return;
    }

    if (clickedvalue === '%') {
      const num = parseFloat(currentdisplay) || 0;
      solutions.textContent = String(holder !== null ? (starter * num) / 100 : num / 100);
      shouldResetDisplay = false;
      return;
    }

    if (clickedvalue === '¹⁄ₓ') {
      const num = parseFloat(currentdisplay);
      if (!num) return;
      solutions.textContent = String(1 / num);
      shouldResetDisplay = true;
      return;
    }

    if (clickedvalue === 'x²') {
      const num = parseFloat(currentdisplay) || 0;
      solutions.textContent = String(num ** 2);
      shouldResetDisplay = true;
      return;
    }

    if (clickedvalue === '²√x') {
      const num = parseFloat(currentdisplay) || 0;
      solutions.textContent = String(num < 0 ? NaN : Math.sqrt(num));
      shouldResetDisplay = true;
      return;
    }

    if (operatorAttr) {
      const num = parseFloat(currentdisplay) || 0;

      if (holder === null) {
        starter = num;
      } else if (!shouldResetDisplay) {
        starter = applyOperator(holder, starter, num);
      }

      holder = operatorAttr;
      shouldResetDisplay = true;
      return;
    }

    if (clickedvalue === '=') {
      if (holder === null) return;

      const num = parseFloat(currentdisplay) || 0;
      const result = applyOperator(holder, starter, num);

      solutions.textContent = String(result);
      starter = 0;
      holder = null;
      shouldResetDisplay = true;
      return;
    }

    if (shouldResetDisplay) {
      currentdisplay = '';
      shouldResetDisplay = false;
    }

    solutions.textContent = currentdisplay + (numberAttr || clickedvalue);
  });
});