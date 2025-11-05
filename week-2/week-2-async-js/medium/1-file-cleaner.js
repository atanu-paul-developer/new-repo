const fs = require("fs").promises;

async function clearnFile(filename) {
  try {
    const content = await fs.readFile(filename, "utf-8");
    const modifiedContent = content.replace(/\s+/g, " ").trim(); // trim cut the spaces from the starting and ending ||
    await fs.writeFile("atanu.txt", modifiedContent, "utf-8");
    console.log("All Done successfully");
  } catch (err) {
    console.log("The occured error is " + err);
  }
}

clearnFile("atanu.txt");
