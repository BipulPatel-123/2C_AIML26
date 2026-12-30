import React, { useState, useRef } from "react";
export default function StudentCRUD() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [editing, setEditing] = useState(null);
  const nextId = useRef(1);
  function reset() { setName(""); setEditing(null); }
  function submit(event) {
    event.preventDefault();
    const value = name.trim();
    if (!value) return;
    if (editing !== null) {
      setStudents(items => items.map(item => item.id === editing ? { ...item, name: value } : item));
    } else {
      const student = { id: nextId.current++, name: value };
      setStudents(items => [...items, student]);
    }
    reset();
  }
  function remove(id) {
    setStudents(items => items.filter(item => item.id !== id));
    if (editing === id) reset();
  }
  return <section><h2>Student CRUD</h2>
    <form onSubmit={submit}>
      <label>Name <input required value={name} onChange={event => setName(event.target.value)} /></label>
      <button>{editing === null ? "Add" : "Save"}</button>
      {editing !== null && <button type="button" onClick={reset}>Cancel</button>}
    </form>
    <ul>{students.map(item => <li key={item.id}>{item.name}{" "}
      <button onClick={() => { setEditing(item.id); setName(item.name); }}>Edit</button>{" "}
      <button onClick={() => remove(item.id)}>Delete</button>
    </li>)}</ul>
  </section>;
}
