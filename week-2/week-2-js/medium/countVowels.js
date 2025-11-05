/*
  Implement a function `countVowels` that takes a string as an argument and returns the number of vowels in the string.
  Note: Consider both uppercase and lowercase vowels ('a', 'e', 'i', 'o', 'u').

  Once you've implemented the logic, test your code by running
*/

function countVowels(str) {
  // Your code here
  let finalstr = str.toLowerCase();
  let count = 0;
  for (let i = 0; i < finalstr.length; i++) {
    if (finalstr[i] == "a") {
      count++;
    } else if (finalstr[i] == "e") {
      count++;
    } else if (finalstr[i] == "i") {
      count++;
    } else if (finalstr[i] == "o") {
      count++;
    } else if (finalstr[i] == "u") {
      count++;
    }
  }

  return count;
}

let str = "atanupaulISAProDEVEloper";
countVowels(str);


module.exports = countVowels;