function uniqueValues(arr) {
  return [...new Set(arr)];
}

console.log(uniqueValues([1, 2, 2, 3, 1]));
console.log(uniqueValues(["a", "b", "a", "c"]));
