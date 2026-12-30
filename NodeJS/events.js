const { EventEmitter } = require("node:events");
const events = new EventEmitter();
events.on("studentAdded", name => console.log("Added:", name));
events.once("studentAdded", () => console.log("First student registered"));
events.emit("studentAdded", "Asha");
events.emit("studentAdded", "Ravi");
