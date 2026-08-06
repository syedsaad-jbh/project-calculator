let result = "0";
let runningTotal = 0;
let previousSymbol;
let equation = ""; // New equation
const screen = document.querySelector("#display");
const equationScreen = document.querySelector(".equation");

function buttonClick(value) {
  if (isNaN(parseInt(value))) {
    handleSymbol(value);
  } else {
    handleNumber(value);
  }
  rerender();
}

function handleNumber(number) {
  if (previousSymbol === null) {
    equation = "";
  }

  if (result === "0") {
    result = number;
  } else {
    result += number;
  }
}

function handleMath(value) {
  if (result === "0") {
    // Nothing Happens
    return;
  }
  const intResult = parseInt(result);
  if (runningTotal === 0) {
    runningTotal = intResult;
  } else {
    flushOperation(intResult);
  }
  previousSymbol = value;
  result = "0";
  console.log("running total", runningTotal);
}

function flushOperation(intResult) {
  if (previousSymbol === "+") {
    runningTotal += intResult;
  } else if (previousSymbol === "-") {
    runningTotal -= intResult;
  } else if (previousSymbol === "×") {
    runningTotal *= intResult;
  } else if (previousSymbol === "÷") {
    runningTotal /= intResult;
  }
}

function handleSymbol(symbol) {
  switch (symbol) {
    case "AC":
      result = "0";
      runningTotal = 0;
      previousSymbol = null;
      equation = "";
      break;
    case "=":
      if (previousSymbol === null) {
        return;
      }
      equation = `${runningTotal} ${previousSymbol} ${result} =`;

      flushOperation(parseInt(result));
      previousSymbol = null;
      result = "" + runningTotal;
      runningTotal = 0;

      break;
    case "⌫":
      if (result !== "0") {
        if (result.length === 1) {
          result = "0";
        } else {
          result = result.substring(0, result.length - 1);
        }
      } else if (previousSymbol) {
        result = "" + runningTotal;
        runningTotal = 0;
        previousSymbol = null;
      }

      break;
    case "+":
    case "-":
    case "×":
    case "÷":
      handleMath(symbol);
      break;
  }
}

function init() {
  document
    .querySelector(".calc-buttons")
    .addEventListener("click", function (event) {
      buttonClick(event.target.innerText);
    });
}

function rerender() {
  if (previousSymbol) {
    screen.innerText = `${runningTotal} ${previousSymbol} ${result !== "0" ? "" + result : ""}`;
  } else {
    screen.innerText = result;
  }
  equationScreen.innerText = equation;
}

init();
