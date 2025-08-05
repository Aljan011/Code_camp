import Clock from "../clock";
import View from "./../../view/index";
import "./styles.css";

export default class Calculator extends View {
    constructor(data, options) {
        super(data, options);
        this.initialize();
    }

    initialize() {
        console.log("Calculator initialized with data:", this.data);
        this.options = options; 
        this.maxDigit = 17;
        this.currentValue = "0";
        this.accumulator = 0;
        this.operator = null;
        this.previousOperator = null;
    }

    getAttributes() {
        return {
            id: "calculator",
            class: "hamro calculator"
        };
    }

    getTemplateContext() {
        return {
            brandName: "Casio",
            digitCount: "17"
        };
    }

    getEvents() {
        return {
            ".calculator__body-key": {
                click: this.handleKeyClick.bind(this)
            }
        };
    }

    getTemplate() {
        return (context) => {
            return `
            <div class="calculator__display">
                <div class="calculator__display-branding">
                    <h3 class="calculator__display-branding-brand">${context.brandName}</h3>
                    <h3 class="calculator__display-branding-info">${context.digitCount}</h3>
                </div>
                <div class="calculator__display-output">0</div>
            </div>
            <div class="calculator__body">
                <div class="calculator__body-key" data-operator="add">+</div>
                <div class="calculator__body-key" data-operator="subtract">-</div>
                <div class="calculator__body-key" data-operator="multiply">&times;</div>
                <div class="calculator__body-key" data-operator="divide">/</div>
                <div class="calculator__body-key" data-value="7">7</div>
                <div class="calculator__body-key" data-value="8">8</div>
                <div class="calculator__body-key" data-value="9">9</div>
                <div class="calculator__body-key" data-action="clear">CE</div>
                <div class="calculator__body-key" data-value="4">4</div>
                <div class="calculator__body-key" data-value="5">5</div>
                <div class="calculator__body-key" data-value="6">6</div>
                <div class="calculator__body-key calculator__body-equal" data-action="equals">=</div>
                <div class="calculator__body-key" data-value="1">1</div>
                <div class="calculator__body-key" data-value="2">2</div>
                <div class="calculator__body-key" data-value="3">3</div>
                <div class="calculator__body-key calculator__body-zero" data-value="0">0</div>
                <div class="calculator__body-key" data-prefix="point">.</div>
            </div>`;
        };
    }

    OnBeforeRender() {
        console.log("Calculator is about to render with data:", this.data);
    }

    OnRender() {
        console.log("Calculator rendered successfully.");
        this.calculatorDisplay = this.$el.querySelector('.calculator__display-output');
        this.branding = this.$el.querySelector('.calculator__display-branding-info');

        if (this.options.displayClock) {
            this.displayClock();
        }
    }

    displayClock() {
        const clock = new Clock({
            second: 0,
            minute: 0,
            hour: 12,
            meridiem: "AM"
        }, {
            areButtonsVisible: true,
        });
        clock.render(this.branding);
    }

    handleKeyClick(event) {
        const action = Object.keys(event.target.dataset)[0];
        const value = Object.values(event.target.dataset)[0];

        switch (action) {
            case "value":
                this.handleValue(value);
                break;
            case "operator":
                this.handleOperator(value);
                break;
            case "action":
                this.handleAction(value);
                break;
            default:
                this.handlePrefix(value);
                break;
        }
    }

    handleOperator(new_operator) {
        if (this.hasOperatorChanged(new_operator)) {
            if (this.previousOperator) {
                this.calculateValue();
                this.refreshDisplay();
                this.previousOperator = null;
            }
            this.operator = new_operator;
        }
    }

    handleAction(action) {
        switch (action) {
            case "clear":
                this.hardReset();
                this.refreshDisplay();
                break;
            case "equals":
                this.finalCalculation();
                this.refreshDisplay();
                break;
            default:
                break;
        }
    }

    handlePrefix() {
        this.handleValue(".");
    }

    finalCalculation() {
        if (this.previousOperator) {
            this.calculateValue();
            this.previousOperator = null;
        }
    }

    refreshDisplay() {
        this.calculatorDisplay.textContent = "";
        setTimeout(() => {
            this.calculatorDisplay.textContent = this.currentValue;
        }, 100);
    }

    calculateValue() {
        switch (this.previousOperator) {
            case "add":
                this.accumulator = this.round(this.accumulator + +this.currentValue, 2);
                break;
            case "subtract":
                this.accumulator = this.round(this.accumulator - +this.currentValue, 2);
                break;
            case "multiply":
                this.accumulator = this.round(this.accumulator * +this.currentValue, 2);
                break;
            case "divide":
                this.accumulator = this.round(this.accumulator / +this.currentValue, 2);
                break;
            default:
                break;
        }
        this.currentValue = this.accumulator.toString();
    }

    handleValue(value) {
        if (this.operator) {
            this.previousOperator = this.operator;
            this.operator = null;
            this.accumulator = +this.currentValue;
            this.currentValue = value;
            this.refreshDisplay();
            return;
        }

        if (this.currentValue.length >= this.maxDigit) return;
        if (!this.checkDecimalValidity(value)) return;

        if (this.currentValue === "0") {
            this.currentValue = value;
        } else {
            this.currentValue += value;
        }

        this.refreshDisplay();
    }

    hardReset() {
        this.currentValue = "0";
        this.accumulator = 0;
        this.operator = null;
        this.previousOperator = null;
    }

    round(value, place) {
        if (value == null) return value;
        const x = 10 ** place;
        return Math.round(value * x) / x;
    }

    hasOperatorChanged(new_operator) {
        return this.operator !== new_operator;
    }

    checkDecimalValidity(value) {
        if (value !== ".") return true;
        return !this.currentValue.includes(".");
    }
}
