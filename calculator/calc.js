const maxDigit = 17;
let currentValue = "0";
let accumulator = 0;
let operator = null;
let prevOperator = null;
let new_operator = null;

const calculator = document.getElementById("calculator");
const calculatorKeys = calculator.querySelectorAll(".calculator-keys");
const display = document.querySelector(".calculator-display-output");

function round (value , place) {
    return Math.round(value * Math.pow(10, place)) / Math.pow(10, place);
}

function calculateValue() {

    switch (prevOperator) {
        case "add":
            accumulator = round((accumulator += +currentValue), 2);
            break;
        case "subtract":
            accumulator= round((accumulator -= +currentValue), 2);
            break;
        case "multiply":
            accumulator= round((accumulator *= +currentValue), 2);
            break;
        case "divide":
            if (currentValue === 0) {
                display.textContent = "Error";
                return;
            }
            accumulator= round((accumulator /= +currentValue), 2);
            break;
        default:
            return;
    }

    currentValue = accumulator;
}

function pointHandler(value) {
    if (value !== "." && currentValue.includes(".")) {
        return true; 
    }
}

function handleEquals () {
    if (prevOperator) {
        calculateValue();
        prevOperator = null;
    }
} 
    

function handleValue(value) {
    if (operator) {
        prevOperator = operator;
        operator = null;
        accumulator = parseFloat(currentValue);
        currentValue = value;
        refreshDisplay();
        return;
    }
    if (currentValue.length >= maxDigit) return;
    if (value === ".") {
        pointHandler(value);
        return;
    }
    if (currentValue === "0" ) 
        currentValue = value;
    else 
        currentValue += value;
    refreshDisplay();
}

function prefixhandle() {
    handleValue(".");
}

function hasOperatorChanged(new_operator) {
    return operator !== new_operator;
}


function handleOperator(new_operator) {
    if (hasOperatorChanged(new_operator)) {
        if (prevOperator) {
            calculateValue();
            refreshDisplay();
            prevOperator = null;
        }
        operator = new_operator;
    }
}

function refreshDisplay() {
    display.textContent = "";
    setTimeout(() => {
        display.textContent = currentValue;
    }, 100);
    }

    function clearCalculator() {
        currentValue = "0";
        accumulator = 0;
        operator = null;
        prevOperator = null;
        display.textContent = currentValue;
    }


function handleAction(action) {
    switch (action) {
        case "clear":
            clearCalculator();
            refreshDisplay();
            break;
        case "equals":
            if (operator) {
                handleEquals();
                refreshDisplay();
                operator = null;
            }
            break;
        default:
            break;
    }
    
}


function EventListener(event) {
    const action = Object.keys(event.target.dataset)[0];
    const value = Object.values(event.target.dataset)[0];

    switch(action) {
        case "value":
            handleValue(value);
            break;
    
        case "operator":
            handleOperator(value);
            break;

        case "action":
            handleAction(value);
            break;
        
        default:
            prefixhandle();
            break;
    }
}

calculatorKeys.forEach(key => {
    key.addEventListener("click", EventListener);
});