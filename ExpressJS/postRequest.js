const express = require("express");
const app = express();
app.use(express.json());
const students = [];
let nextId = 1;
app.post("/students", (req, res) => {
  const name = req.body?.name;
  if (typeof name !== "string" || !name.trim()) {
    return res.status(400).json({ error: "Name is required" });
  }
  const student = { id: nextId++, name: name.trim() };
  students.push(student);
  res.status(201).json(student);
});
if (require.main === module) {
  app.listen(process.env.PORT || 3000, "127.0.0.1", () => console.log("Server ready"));
}
module.exports = app;
