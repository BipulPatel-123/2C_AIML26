const path = require("node:path");
const file = path.join("practicals", "javascript", "index.html");
console.log("Joined:", file);
console.log("Directory:", path.dirname(file));
console.log("Base:", path.basename(file));
console.log("Extension:", path.extname(file));
console.log("Parsed:", path.parse(file));
