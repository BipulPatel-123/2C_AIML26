import React from "react";
function StudentCard({ name, course }) {
  return <article><h3>{name}</h3><p>Course: {course}</p></article>;
}
export default function Props() {
  return <section><h2>Student cards</h2><StudentCard name="Asha" course="CSE" /><StudentCard name="Ravi" course="AIML" /></section>;
}
