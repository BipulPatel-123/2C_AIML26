const fs = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");
async function run() {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), "fsd-"));
  try {
    const file = path.join(directory, "notes.txt");
    await fs.writeFile(file, "Node.js file system\n");
    await fs.appendFile(file, "Practice completed\n");
    console.log(await fs.readFile(file, "utf8"));
  } finally {
    await fs.rm(directory, { recursive: true, force: true });
  }
}
run().catch(error => { console.error(error); process.exitCode = 1; });
