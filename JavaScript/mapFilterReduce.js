const marks = [45, 82, 76, 91, 33];
const grades = marks.map(mark => mark >= 40 ? "Pass" : "Fail");
const passed = marks.filter(mark => mark >= 40);
const average = marks.reduce((total, mark) => total + mark, 0) / marks.length;
console.log({ grades, passed, average });
