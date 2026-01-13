"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function TodoPage() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [slug, setSlug] = useState("");
  const [baseUrl, setBaseUrl] = useState("");

  // Get base URL (http://localhost:3000)
  useEffect(() => {
    setBaseUrl(window.location.origin);
  }, []);

  useEffect(() => {
    const savedTodos = JSON.parse(localStorage.getItem("todos")) || [];
    setTodos(savedTodos);
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // Generate slug while typing
  const handleChange = (e) => {
    const value = e.target.value;
    setText(value);

    const generatedSlug = value
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-");

    setSlug(generatedSlug);
  };

  const addTodo = () => {
    if (!text.trim()) return;

    setTodos([...todos, { text, slug }]);
    setText("");
    setSlug("");
  };

  const removeTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  return (
    <div className="box">
      <h2>My Todo List</h2>

      <div className="row">
        <input
          value={text}
          onChange={handleChange}
          placeholder="Write todo..."
        />
        <button onClick={addTodo}>Add</button>
      </div>

      {/* 🌐 FULL URL Preview */}
      {slug && (
        <p style={{ fontSize: "12px", color: "gray", marginTop: "6px" }}>
          URL Preview:{" "}
          <strong>
            {baseUrl}/todo/{slug}
          </strong>
        </p>
      )}

      <ul>
        {todos.map((todo, index) => (
          <li key={index}>
            <Link href={`/todo/${todo.slug}`}>
              {todo.text}
            </Link>
            <span onClick={() => removeTodo(index)}>✖</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
