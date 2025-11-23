const display = document.getElementById("display");
const historyList = document.getElementById("history-list");
let history = [];
let currentInput = "";
let operator = null;
let firstOperand = null;

function addToHistory(num1, op, num2, result) {
  const entry = { operand1: num1, operator: op, operand2: num2, result, timestamp: new Date().toLocaleTimeString() };
  history.push(entry);
  updateHistoryUI();
}

function updateHistoryUI() {
  historyList.innerHTML = "";
  if (history.length === 0) {
    historyList.innerHTML = "<li>No calculations yet.</li>";
    return;
  }
  history.forEach(entry => {
    const li = document.createElement("li");
    li.textContent = `${entry.operand1} ${entry.operator} ${entry.operand2} = ${entry.result} (${entry.timestamp})`;
    historyList.appendChild(li);
  });
}

function clearCalculator() {
  display.value = "";
  currentInput = "";
  operator = null;
  firstOperand = null;
}

function calculate() {
  if (operator && firstOperand != null && currentInput !== "") {
    const num1 = parseFloat(firstOperand);
    const num2 = parseFloat(currentInput);
    let result;

    switch(operator) {
      case "+": result = num1 + num2; break;
      case "-": result = num1 - num2; break;
      case "*": result = num1 * num2; break;
      case "/": 
        if (num2 === 0) { alert("Error: Division by zero!"); clearCalculator(); return; }
        result = num1 / num2; 
        break;
    }

    display.value = result;
    addToHistory(num1, operator, num2, result);
    firstOperand = result;
    currentInput = "";
    operator = null;
  }
}

document.querySelectorAll(".num").forEach(button => {
  button.addEventListener("click", () => { currentInput += button.dataset.num; display.value = currentInput; });
});

document.querySelectorAll(".operator").forEach(button => {
  button.addEventListener("click", () => {
    if (currentInput === "" && firstOperand == null) return;
    if (firstOperand == null) { firstOperand = currentInput; currentInput = ""; }
    operator = button.dataset.op;
    display.value = operator;
  });
});

document.getElementById("equals").addEventListener("click", calculate);
document.getElementById("clear").addEventListener("click", clearCalculator);
