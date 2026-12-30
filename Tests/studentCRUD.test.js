const { test } = require("node:test");
const assert = require("node:assert/strict");
const app = require("../ExpressJS/studentCRUD");
const { once } = require("node:events");

test("student CRUD lifecycle", async () => {
  const server = app.listen(0, "127.0.0.1");
  try {
    await once(server, "listening");
    const base = "http://127.0.0.1:" + server.address().port;
    const request = (path, method = "GET", data) => fetch(base + path, {
      method, ...(data === undefined ? {} : { headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) })
    });
    assert.deepEqual(await (await request("/students")).json(), []);
    assert.equal((await request("/students", "POST", { name: " " })).status, 400);
    const created = await request("/students", "POST", { name: "Asha" });
    assert.equal(created.status, 201);
    const student = await created.json();
    const path = "/students/" + student.id;
    assert.deepEqual(await (await request(path)).json(), student);
    assert.equal((await request(path, "PUT", { name: "" })).status, 400);
    assert.deepEqual(await (await request(path, "PUT", { name: "Ravi" })).json(), { id: student.id, name: "Ravi" });
    assert.equal((await request(path, "DELETE")).status, 204);
    assert.equal((await request(path)).status, 404);
    assert.equal((await request(path, "DELETE")).status, 404);
    assert.deepEqual(await (await request("/students")).json(), []);
  } finally {
    await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
  }
});
