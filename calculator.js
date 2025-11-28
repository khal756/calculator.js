let history = [];

function add(a, b) {
    let result = a + b;
    saveHistory(a, b, "+", result);
    return result;
}

function subtract(a, b) {
    let result = a - b;
    saveHistory(a, b, "-", result);
    return result;
}

function multiply(a, b) {
    let result = a * b;
    saveHistory(a, b, "*", result);
    return result;
}

function divide(a, b) {
    if (b === 0) return null;
    let result = a / b;
    saveHistory(a, b, "/", result);
    return result;
}

function saveHistory(a, b, operator, result) {
    history.push(`${a} ${operator} ${b} = ${result}`);
}

function showHistory() {
    for (let item of history) {
        console.log(item);
    }
}
