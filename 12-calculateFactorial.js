function calculateFactorial(n) {
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

console.log(calculateFactorial(5));
console.log(calculateFactorial(0));
