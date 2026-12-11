function repeatString(str, count) {
  let result = "";
  for (let i = 0; i < count; i++) {
    result += str;
  }
  return result;
}

console.log(repeatString("ab", 3));
console.log(repeatString("x", 0));
