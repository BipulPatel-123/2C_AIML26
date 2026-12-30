const express = require("express");
const app = express();

app.use(express.json());

let employees = [
    { id: 1, name: "Bipul", salary: 25000 },
    { id: 2, name: "Dhruv", salary: 30000 }
];

// GET - Display all employees
app.get("/employees", (req, res) => {
    res.json(employees);
});

// POST - Add employee
app.post("/employees", (req, res) => {
    employees.push(req.body);
    res.send("Employee added successfully");
});

// PUT - Update employee
app.put("/employees/:id", (req, res) => {
    let emp = employees.find(e => e.id == req.params.id);

    if (emp) {
        Object.assign(emp, req.body);
        res.send("Employee updated successfully");
    } else {
        res.status(404).send("Employee not found");
    }
});

// DELETE - Remove employee
app.delete("/employees/:id", (req, res) => {
    employees = employees.filter(e => e.id != req.params.id);
    res.send("Employee deleted successfully");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});