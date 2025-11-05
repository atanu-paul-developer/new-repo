const fs = require("fs").promises;

async function writecontentInfile(file, content) {
    try {
        await fs.writeFile(file, content, "utf-8");
        console.log("Content saved successfully");
    } catch(err) {
        console.log("the error is " + err);
    }
}

writecontentInfile("b.txt", "hello to file b");
