const { test } = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { once } = require("node:events");
const { JSDOM } = require("jsdom");

function browser(file) {
  return new JSDOM(readFileSync(join(__dirname, "../JavaScript", file), "utf8"), { runScripts: "dangerously" });
}
test("DOM creates a topic and clears the input", () => {
  const dom = browser("dom.html");
  try {
    const d = dom.window.document;
    d.querySelector("input").value = "JavaScript";
    d.querySelector("button").click();
    assert.equal(d.querySelector("li").textContent, "JavaScript");
    assert.equal(d.querySelector("input").value, "");
  } finally { dom.window.close(); }
});
test("events update click count and live preview", () => {
  const dom = browser("events.html");
  try {
    const d = dom.window.document;
    d.querySelector("button").click();
    assert.equal(d.querySelector("#result").textContent, "Clicks: 1");
    const input = d.querySelector("input");
    input.value = "Hello";
    input.dispatchEvent(new dom.window.Event("input", { bubbles: true }));
    assert.equal(d.querySelector("#preview").textContent, "Hello");
  } finally { dom.window.close(); }
});
test("validation rejects invalid entries and accepts valid ones", () => {
  const dom = browser("validation.html");
  try {
    const d = dom.window.document;
    const submit = () => d.querySelector("form").dispatchEvent(new dom.window.Event("submit", { cancelable: true }));
    submit();
    assert.match(d.querySelector("#status").textContent, /name/);
    d.querySelector("#name").value = "Asha";
    d.querySelector("#email").value = "bad";
    submit();
    assert.match(d.querySelector("#status").textContent, /email/);
    d.querySelector("#email").value = "asha@example.test";
    submit();
    assert.match(d.querySelector("#status").textContent, /Form is valid/);
  } finally { dom.window.close(); }
});
async function withServer(server, check) {
  try {
    if (!server.listening) await once(server, "listening");
    const base = "http://127.0.0.1:" + server.address().port;
    await check((path, method = "GET", data) => fetch(base + path, {
      method, ...(data === undefined ? {} : { headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) })
    }));
  } finally {
    await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
  }
}
test("native HTTP server routes and methods", () =>
  withServer(require("../NodeJS/server").listen(0, "127.0.0.1"), async request => {
    assert.equal(await (await request("/")).text(), "Welcome to Node.js");
    assert.equal((await request("/services")).status, 200);
    assert.equal((await request("/missing")).status, 404);
    assert.equal((await request("/", "POST")).status, 405);
  }));
test("Express welcome and health", () =>
  withServer(require("../ExpressJS/expressServer").listen(0, "127.0.0.1"), async request => {
    assert.equal((await request("/")).status, 200);
    assert.deepEqual(await (await request("/health")).json(), { status: "ok" });
  }));
test("Express GET example", () =>
  withServer(require("../ExpressJS/getRequest").listen(0, "127.0.0.1"), async request => {
    assert.equal((await (await request("/students")).json()).length, 2);
    assert.equal((await request("/students/1")).status, 200);
    assert.equal((await request("/students/99")).status, 404);
  }));
test("Express POST example", () =>
  withServer(require("../ExpressJS/postRequest").listen(0, "127.0.0.1"), async request => {
    assert.equal((await request("/students", "POST", {})).status, 400);
    const response = await request("/students", "POST", { name: "Asha" });
    assert.equal(response.status, 201);
    assert.deepEqual(await response.json(), { id: 1, name: "Asha" });
  }));
test("Express PUT example", () =>
  withServer(require("../ExpressJS/putRequest").listen(0, "127.0.0.1"), async request => {
    assert.equal((await request("/students/99", "PUT", { name: "Ravi" })).status, 404);
    assert.equal((await request("/students/1", "PUT", {})).status, 400);
    const response = await request("/students/1", "PUT", { name: "Ravi" });
    assert.deepEqual(await response.json(), { id: 1, name: "Ravi" });
  }));
test("Express DELETE example", () =>
  withServer(require("../ExpressJS/deleteRequest").listen(0, "127.0.0.1"), async request => {
    assert.equal((await request("/students/1", "DELETE")).status, 204);
    assert.equal((await request("/students/1", "DELETE")).status, 404);
  }));
