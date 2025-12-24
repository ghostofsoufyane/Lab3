// exo4.js

const fs = require('fs');

const text = process.argv[2];

if (!text) {
  console.log("Usage: node exo4.js \"your text here\"");
  process.exit(1);
}

fs.writeFileSync('f.txt', text);
console.log("The file has been saved!");
