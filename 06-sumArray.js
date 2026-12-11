function sumArray(arr) {
  let sum = 0;
  for (const num of arr) {
    sum += num;
  }
  return sum;
}

console.log(sumArray([1, 2, 3]));
console.log(sumArray([10, -5, 2]));
