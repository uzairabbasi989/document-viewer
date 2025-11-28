"use client";
import React, { useState } from "react";

type Todo = {
  id: string;
  value: string;
};

const App = () => {
  const [input, setInput] = useState("");
  const [todos, setTodos] = useState<Todo[]>([]);
  const [editIndex, setEditIndex] = useState<number | null>(null);

  const handleAddOrUpdate = () => {
    if (!input.trim()) return;

    if (editIndex !== null) {
      // update
      const updated = [...todos];
      updated[editIndex].value = input;
      setTodos(updated);
      setEditIndex(null);
    } else {
      // add new
      setTodos([...todos, { id: crypto.randomUUID(), value: input }]);
    }

    setInput("");
  };

  const handleDelete = (id: string) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const startEdit = (index: number) => {
    setInput(todos[index].value);
    setEditIndex(index);
  };

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        maxWidth: "600px",
        margin: "0 auto",
        padding: "20px",
      }}
    >
      <h1 style={{ textAlign: "center", color: "green", marginBottom: "10px" }}>
        GeeksforGeeks
      </h1>

      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>TODO LIST</h2>

      <div style={{ display: "flex", marginBottom: "20px", gap: "10px" }}>
        <input
          style={{
            flexGrow: 1,
            padding: "10px",
            fontSize: "1.2rem",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
          placeholder={editIndex !== null ? "Edit item..." : "Add item..."}
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          style={{
            padding: "10px 20px",
            fontSize: "1.2rem",
            backgroundColor: "#4caf50",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
          onClick={handleAddOrUpdate}
        >
          {editIndex !== null ? "Update" : "Add"}
        </button>
      </div>

      <div style={{ background: "#f9f9f9", padding: 20, borderRadius: 8 }}>
        {todos.length ? (
          todos.map((todo, i) => (
            <div
              key={todo.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "10px",
              }}
            >
              <span style={{ flexGrow: 1, fontSize: "1.2rem" }}>
                {todo.value}
              </span>

              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  style={{
                    padding: "10px",
                    backgroundColor: "#f44336",
                    borderRadius: "8px",
                    color: "white",
                    border: "none",
                    cursor: "pointer",
                  }}
                  onClick={() => handleDelete(todo.id)}
                >
                  Delete
                </button>

                <button
                  style={{
                    padding: "10px",
                    backgroundColor: "#2196f3",
                    borderRadius: "8px",
                    color: "white",
                    border: "none",
                    cursor: "pointer",
                  }}
                  onClick={() => startEdit(i)}
                >
                  Edit
                </button>
              </div>
            </div>
          ))
        ) : (
          <p style={{ textAlign: "center", color: "#777" }}>
            No items in the list
          </p>
        )}
      </div>
    </div>
  );
};

export default App;
