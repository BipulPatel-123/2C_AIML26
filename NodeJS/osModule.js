const os = require("node:os");
console.log("Platform:", os.platform());
console.log("Architecture:", os.arch());
console.log("Logical CPUs:", os.availableParallelism());
console.log("Total memory (GiB):", (os.totalmem() / 1024 ** 3).toFixed(2));
