let display = document.getElementById("display");

// Append character to display
function append(value) {
  display.value += value;
}

// Clear the display
function clearDisplay() {
  display.value = "";
}

// Evaluate the full expression (including ^ replacement)
function calculate() {
  try {
    let expr = display.value;

    // Replace ^ with ** for exponentiation
    expr = expr.replace(/\^/g, "**");

    let result = new Function("return " + expr)();
display.value = result;
addToHistory(expr, result);
  } catch (e) {
    display.value = "Error";
  }
}

// Apply scientific functions
function applyFunction(funcName) {
  try {
    let val = parseFloat(display.value);

    let result;

    switch (funcName) {
      case 'sin':
        result = Math.sin(toRadians(val));
        break;
      case 'cos':
        result = Math.cos(toRadians(val));
        break;
      case 'tan':
        result = Math.tan(toRadians(val));
        break;
      case 'asin':
        result = toDegrees(Math.asin(val));
        break;
      case 'acos':
        result = toDegrees(Math.acos(val));
        break;
      case 'atan':
        result = toDegrees(Math.atan(val));
        break;
      case 'sqrt':
        result = Math.sqrt(val);
        break;
      case 'log':
        result = Math.log10(val);
        break;
      case 'ln':
        result = Math.log(val);
        break;
      default:
        result = "Error";
    }

    display.value = roundResult(result);
  } catch (e) {
    display.value = "Error";
  }
}

// Convert degrees to radians
function toRadians(deg) {
  return deg * (Math.PI / 180);
}

// Convert radians to degrees
function toDegrees(rad) {
  return rad * (180 / Math.PI);
}

// Optional: Round to 6 decimal places
function roundResult(value) {
  return Math.round(value * 1e6) / 1e6;
}
// Handle keyboard input
document.addEventListener("keydown", function (e) {
  const key = e.key;

  // Numbers and basic operators
  if (!isNaN(key) || "+-*/().".includes(key)) {
    append(key);
  } else if (key === "Enter") {
    e.preventDefault();
    calculate();
  } else if (key === "Backspace") {
    display.value = display.value.slice(0, -1);
  } else if (key === "Escape") {
    clearDisplay();
  } else if (key === "^") {
    append("^");
  }
});
// -------- Theme toggle with persistence --------
function toggleDarkMode() {
  const isDark = document.body.classList.toggle("dark-mode");
  const btn = document.getElementById("themeToggle");
  if (btn) btn.textContent = isDark ? "☀️" : "🌙";
  // persist preference
  try {
    localStorage.setItem("calcThemeDark", isDark ? "1" : "0");
  } catch (e) {
    // localStorage may be unavailable in some contexts; ignore
  }
}

// Initialize theme on load (call this once)
(function initTheme() {
  let preferDark = null;
  try {
    preferDark = localStorage.getItem("calcThemeDark");
  } catch (e) {
    preferDark = null;
  }

  // If preference saved, use it. Otherwise leave default (light)
  if (preferDark === "1") {
    document.body.classList.add("dark-mode");
  } else if (preferDark === "0") {
    document.body.classList.remove("dark-mode");
  }

  // Ensure the button text matches the current state
  const btn = document.getElementById("themeToggle");
  if (btn) btn.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
})();


function addToHistory(expression, result) {
  const historyList = document.getElementById("history");
  const li = document.createElement("li");
  li.className = "list-group-item";
  li.textContent = `${expression} = ${result}`;
  historyList.prepend(li);

  // Save to localStorage
  let history = JSON.parse(localStorage.getItem("calcHistory")) || [];
  history.unshift({ expression, result });

  // Limit to 10 items
  if (history.length > 10) history.pop();

  localStorage.setItem("calcHistory", JSON.stringify(history));
}
function loadHistory() {
  const history = JSON.parse(localStorage.getItem("calcHistory")) || [];
  const historyList = document.getElementById("history");

  history.forEach(item => {
    const li = document.createElement("li");
    li.className = "list-group-item";
    li.textContent = `${item.expression} = ${item.result}`;
    historyList.appendChild(li);
  });
}

// Load on page load
window.onload = function () {
  loadHistory();
};
function clearHistory() {
  localStorage.removeItem("calcHistory"); // remove from storage
  const historyList = document.getElementById("history");
  historyList.innerHTML = ""; // clear UI list
}
function backspace() {
  display.value = display.value.slice(0, -1);
}

let backspaceTimer;

function startBackspaceTimer(btn) {
  btn.classList.add("glow");
  backspaceTimer = setTimeout(() => {
    clearDisplay(); // Long press → clear all
    btn.classList.remove("glow");
  }, 1000); // 1 second hold
}

function cancelBackspaceTimer(btn) {
  clearTimeout(backspaceTimer);
  btn.classList.remove("glow");
  backspace(); // Short press → delete last character
}


