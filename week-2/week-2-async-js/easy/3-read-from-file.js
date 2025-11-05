const fs = require('fs');
let file = 'a.txt';

fs.readFile(file, 'utf-8', (err, data) => {
    if(err) {
        console.log(err);
    } else {
        console.log(data);
    }
});

// promisified approach -- by then and catch

// const fs = require("fs").promises;

// fs.readFile("atanu.txt", "utf-8")
// .then((resolve) => {
//     console.log(resolve);
// })
// .catch((reject) => {
//     console.log(reject);
// })


// expensive operation --

function expensiveOperation() {
    let sum=0;
    for (let i=0; i< 1e8; i++) {
        sum+=i;
    }
    console.log("Expensive operation done!");
}

expensiveOperation();