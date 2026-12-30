function calculate(a, b, operation) {
  return operation(a, b);
}
const add = (a, b) => a + b;
const multiply = (a, b) => a * b;
console.log(calculate(4, 5, add));
console.log(calculate(4, 5, multiply));
