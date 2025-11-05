/*
  Implement a function `calculateTotalSpentByCategory` which takes a list of transactions as parameter
  and return a list of objects where each object is unique category-wise and has total price spent as its value.
  transactions is an array where each
  Transaction - an object like 
        {
		id: 1,
		timestamp: 1656076800000,
		price: 10,
		category: 'Food',
		itemName: 'Pizza',
	}
  Output - [{ category: 'Food', totalSpent: 10 }] // Can have multiple categories, only one example is mentioned here
*/

// }; // this process print the same output

function calculateTotalSpentByCategory(transactions) {
    const categoryTotalMap = {};
    transactions.forEach((transaction) => {
      const { category, price } = transaction;
      if (category in categoryTotalMap) {
        categoryTotalMap[category] += price;   // add with exixting value 
      } else {
        categoryTotalMap[category] = price; // this mean {Food: 240} // add new 
      }
    });
    const result = [];
    for (const category in categoryTotalMap) {
      result.push({ category, totalSpent: categoryTotalMap[category] });
    }
    return result;
  }

let transactions = [
  {
    id: 1,
		timestamp: 1656076800001,
		price: 240,
		category: 'Food',
		itemName: 'Pizza',
  },
];

calculateTotalSpentByCategory(transactions);

module.exports = calculateTotalSpentByCategory;