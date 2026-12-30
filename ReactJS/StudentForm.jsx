import React, { useState } from "react";
export default function StudentForm() {
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState("");
  function submit(event) {
    event.preventDefault();
    if (!name.trim()) return;
    setSubmitted(name.trim());
    setName("");
  }
  return <section><h2>Student form</h2><form onSubmit={submit}>
    <label>Name <input required value={name} onChange={event => setName(event.target.value)} /></label>
    <button>Submit</button>
  </form><p role="status">{submitted && "Submitted: " + submitted}</p></section>;
}
