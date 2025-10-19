import React, { useState } from "react";
import "./App.css";
import InputForm from "./components/InputForm";
import TodoList from "./components/TodoList";

export default function App() {
  const [todos, setTodos] = useState<string[]>([]);

  const handleAddTodo = (task: string) => {
    setTodos((prev) => [...prev, task]);
  };

  const handleResetTodos = () => {
    setTodos([]);
  };

  return (
    <div className="App">
      <h1>My Todo List</h1>
      <InputForm onAdd={handleAddTodo} onReset={handleResetTodos} />
      <TodoList todos={todos} />
    </div>
  );
}
