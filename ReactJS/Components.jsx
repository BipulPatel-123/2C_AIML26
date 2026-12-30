import React from "react";
function Course({ name }) {
  return <li>{name}</li>;
}
export default function Components() {
  return <section><h2>Courses</h2><ul><Course name="JavaScript" /><Course name="React" /></ul></section>;
}
