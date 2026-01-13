"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function TodoPage() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [slug, setSlug] = useState("");
  const [editId, setEditId] = useState(null);

  // 🔹 READ (Fetch Todos)
  useEffect(() => {
    fetch("/api/todos")
      .then((res) => res.json())
      .then((data) => setTodos(data));
  }, []);

  // 🔹 Handle input + slug
  const handleChange = (e) => {
    const value = e.target.value;
    setText(value);
    setSlug(value.toLowerCase().trim().replace(/\s+/g, "-"));
  };

  // 🔹 CREATE or UPDATE
  const handleSubmit = async () => {
    if (!text.trim()) return;

    if (editId) {
      // UPDATE
      await fetch("/api/todos", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: editId, text }),
      });

      setTodos((prev) =>
        prev.map((todo) =>
          todo._id === editId ? { ...todo, text } : todo
        )
      );

      setEditId(null);
    } else {
      // CREATE
      const res = await fetch("/api/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, slug }),
      });

      const newTodo = await res.json();
      setTodos((prev) => [...prev, newTodo]);
    }

    setText("");
    setSlug("");
  };

  // 🔹 DELETE
  const handleDelete = async (id) => {
    await fetch("/api/todos", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });

    setTodos((prev) => prev.filter((todo) => todo._id !== id));
  };

  // 🔹 EDIT
  const handleEdit = (todo) => {
    setText(todo.text);
    setSlug(todo.slug);
    setEditId(todo._id);
  };

  // 🔹 CANCEL EDIT
  const cancelEdit = () => {
    setText("");
    setSlug("");
    setEditId(null);
  };

  return (
    <div className="box">
      <h2>My Todo List</h2>

      {/* Input section */}
      <div className="row">
        <input
          value={text}
          onChange={handleChange}
          placeholder="Write todo..."
        />
        <button onClick={handleSubmit}>
          {editId ? "Update" : "Add"}
        </button>
        {editId && (
          <button onClick={cancelEdit} style={{ background: "#ccc" }}>
            Cancel
          </button>
        )}
      </div>

      {/* Todo list */}
      <ul>
        {todos.map((todo) => (
          <li key={todo._id} style={{ display: "flex", gap: "8px" }}>
            <Link href={`/todo/${todo.slug}`} style={{ flex: 1 }}>
              {todo.text}
            </Link>

            <button onClick={() => handleEdit(todo)}>Edit</button>
            <button onClick={() => handleDelete(todo._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
