function isValidNumber(value) {
  return value.trim() !== "" && !isNaN(Number(value));
}

function formatResult(a, symbol, b, result) {
  return `${a} ${symbol} ${b} = ${result}`;
}

module.exports = { isValidNumber, formatResult };
