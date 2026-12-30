const express = require("express");
const app = express();
app.use(express.json());
const students = [{ id: 1, name: "Asha" }];
app.put("/students/:id", (req, res) => {
  const student = students.find(item => item.id === Number(req.params.id));
  if (!student) return res.status(404).json({ error: "Student not found" });
  const name = req.body?.name;
  if (typeof name !== "string" || !name.trim()) {
    return res.status(400).json({ error: "Name is required" });
  }
  student.name = name.trim();
  res.json(student);
});
if (require.main === module) {
  app.listen(process.env.PORT || 3000, "127.0.0.1", () => console.log("Server ready"));
}
module.exports = app;
