const express = require("express");
const app = express();
app.use(express.json());
const students = [];
let nextId = 1;
const validName = name => typeof name === "string" && name.trim().length > 0;
app.get("/students", (req, res) => res.json(students));
app.get("/students/:id", (req, res) => {
  const student = students.find(item => item.id === Number(req.params.id));
  if (!student) return res.status(404).json({ error: "Student not found" });
  res.json(student);
});
app.post("/students", (req, res) => {
  if (!validName(req.body?.name)) return res.status(400).json({ error: "Name is required" });
  const student = { id: nextId++, name: req.body.name.trim() };
  students.push(student);
  res.status(201).json(student);
});
app.put("/students/:id", (req, res) => {
  const student = students.find(item => item.id === Number(req.params.id));
  if (!student) return res.status(404).json({ error: "Student not found" });
  if (!validName(req.body?.name)) return res.status(400).json({ error: "Name is required" });
  student.name = req.body.name.trim();
  res.json(student);
});
app.delete("/students/:id", (req, res) => {
  const index = students.findIndex(item => item.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Student not found" });
  students.splice(index, 1);
  res.status(204).end();
});
if (require.main === module) {
  app.listen(process.env.PORT || 3000, "127.0.0.1", () => console.log("Server ready"));
}
module.exports = app;
