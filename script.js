const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");
const historyList = document.getElementById("history-list");

// Add History Clear Function
document.getElementById("clear-history").addEventListener("click", () => {
    historyList.innerHTML = "";
});

function append(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function calculate() {
    try {
        const expression = display.value;
        const result = eval(expression);

        display.value = result;

        addToHistory(expression, result);
    } catch {
        display.value = "Error";
    }
}

// Mouse button actions
buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        animateButton(btn);
        const key = btn.getAttribute("data-key");
        handleInput(key);
    });
});

// Keyboard support
document.addEventListener("keydown", (event) => {
    const key = event.key;
    const btn = [...buttons].find(b => b.getAttribute("data-key") === key);

    if (btn) animateButton(btn);

    handleInput(key);

    if (key === "Backspace") {
        display.value = display.value.slice(0, -1);
    }

    if (key === "Escape") {
        clearDisplay();
    }
});

function handleInput(key) {
    if (!isNaN(key)) {
        append(key);
    } else if (["+", "-", "*", "/"].includes(key)) {
        append(key);
    } else if (key === ".") {
        append(".");
    } else if (key === "Enter" || key === "=") {
        calculate();
    } else if (key === "clear") {
        clearDisplay();
    }
}

// Glow animation
function animateButton(btn) {
    btn.classList.add("active");
    setTimeout(() => btn.classList.remove("active"), 150);
}

// Add item to history
function addToHistory(expression, result) {
    const item = document.createElement("div");
    item.className = "history-item";
    item.textContent = `${expression} = ${result}`;

    item.addEventListener("click", () => {
        display.value = result;
    });

    historyList.prepend(item);
}
