/*
  Implement a function `isPalindrome` which takes a string as argument and returns true/false as its result.
  Note: the input string is case-insensitive which means 'Nan' is a palindrom as 'N' and 'n' are considered case-insensitive.
*/

function isPalindrome(str) {
  let finalstr = '';
  let finalsamecaseStr = str.toLowerCase();
  for(let char of finalsamecaseStr) {
    if((char>'a' && char<'z') || (char>'A' && char<'Z') || (char>1 && char<9)) {
      finalstr = finalstr + char;
    }
  }
  
  // check palindrome 

  let leftchar = 0;
  let rightchar = finalstr.length-1;
  while(leftchar < rightchar) {
    if(finalstr[leftchar] !== finalstr[rightchar]) {
      return false;
    } 

    leftchar++;
    rightchar--;
  }
  return true;

}

let str = "A man,a plan, a canal panama";
isPalindrome(str);

module.exports = isPalindrome;