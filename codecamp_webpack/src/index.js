import './styles.css';
import Calculator from './components/calculator/index';
import Clock from './components/clock/index';

const root = document.getElementById('root');

const calculator = new Calculator({}, {displayClock: false});


calculator.render(root);