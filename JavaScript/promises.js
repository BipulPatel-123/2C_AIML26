function checkMarks(marks) {
  return new Promise((resolve, reject) => {
    if (!Number.isFinite(marks) || marks < 0 || marks > 100) {
      reject(new Error("Marks must be between 0 and 100"));
    } else {
      resolve(marks >= 40 ? "Pass" : "Fail");
    }
  });
}
checkMarks(75).then(console.log).catch(console.error);
checkMarks(120).then(console.log).catch(error => console.log(error.message));
