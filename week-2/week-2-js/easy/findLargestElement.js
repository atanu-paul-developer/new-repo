/*
  Write a function `findLargestElement` that takes an array of numbers and returns the largest element.
  Example:
  - Input: [3, 7, 2, 9, 1]
  - Output: 9
*/

function findLargestElement(numbers) {
    if(numbers.length  === 0) { // for array we cannot directly compare like ( arr == [] ) syntax not corrected , we have to caompare by their length ||
        return undefined;
    } else {
        return Math.max(...numbers);
    }
}

let arrs =  [-2,-6,-4,-8];

findLargestElement(arrs);

module.exports = findLargestElement;