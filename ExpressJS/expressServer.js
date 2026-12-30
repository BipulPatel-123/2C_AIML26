const express = require("express");
const app = express();
app.use(express.json());
app.get("/", (req, res) => res.send("Welcome to Express"));
app.get("/health", (req, res) => res.json({ status: "ok" }));
if (require.main === module) {
  app.listen(process.env.PORT || 3000, "127.0.0.1", () => console.log("Server ready"));
}
module.exports = app;
