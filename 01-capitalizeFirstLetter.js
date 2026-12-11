function capitalizeFirstLetter(str) {
  if (str.length === 0) return "";
  return str[0].toUpperCase() + str.slice(1);
}

console.log(capitalizeFirstLetter("привет"));
console.log(capitalizeFirstLetter("hello"));
