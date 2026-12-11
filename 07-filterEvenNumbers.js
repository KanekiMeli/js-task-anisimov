function filterEvenNumbers(arr) {
  return arr.filter((num) => num % 2 === 0);
}

console.log(filterEvenNumbers([1, 2, 3, 4]));
console.log(filterEvenNumbers([7, 9, 11]));
