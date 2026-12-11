function truncateText(str, maxLength) {
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength) + "...";
}

console.log(truncateText("Очень длинная строка", 10));
console.log(truncateText("Коротко", 10));
