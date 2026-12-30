const subjects = ["HTML", "CSS"];
subjects.push("JavaScript");
subjects.unshift("Git");
console.log("Removed:", subjects.pop());
console.log("Contains CSS:", subjects.includes("CSS"));
console.log("First two:", subjects.slice(0, 2));
console.log("Remaining:", subjects);
