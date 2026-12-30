async function fetchStudent(id) {
  const students = [{ id: 1, name: "Asha" }, { id: 2, name: "Ravi" }];
  const student = students.find(item => item.id === id);
  if (!student) throw new Error("Student not found");
  return student;
}
async function run() {
  for (const id of [1, 9]) {
    try {
      console.log(await fetchStudent(id));
    } catch (error) {
      console.log(error.message);
    }
  }
}
run();
