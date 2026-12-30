function introduce(course, year) {
  return this.name + " studies " + course + " in year " + year;
}
const student = { name: "Asha" };
console.log(introduce.call(student, "CSE", 2));
console.log(introduce.apply(student, ["CSE", 2]));
const bound = introduce.bind(student, "CSE");
console.log(bound(2));
