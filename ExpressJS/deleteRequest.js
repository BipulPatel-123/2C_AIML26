const express = require("express");
const app = express();
app.use(express.json());
const students = [{ id: 1, name: "Asha" }, { id: 2, name: "Ravi" }];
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
