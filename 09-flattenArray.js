function flattenArray(arr) {
  const result = [];
  for (const item of arr) {
    if (Array.isArray(item)) {
      result.push(...item);
    } else {
      result.push(item);
    }
  }
  return result;
}

console.log(flattenArray([[1, 2], [3, [4]]]));
console.log(flattenArray([1, [2, 3], 4]));
