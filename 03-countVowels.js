function countVowels(str) {
  const vowels = "aeiou";
  let count = 0;
  for (const char of str.toLowerCase()) {
    if (vowels.includes(char)) count++;
  }
  return count;
}

console.log(countVowels("Hello"));
console.log(countVowels("JavaScript"));
