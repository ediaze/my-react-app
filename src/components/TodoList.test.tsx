import React from "react";
import { render, screen } from "@testing-library/react";
import TodoList from "./TodoList";

describe("TodoList", () => {
  test("Displays all todo items", () => {
    const todos = ["Buy milk", "Walk the dog", "Read a book"];
    render(<TodoList todos={todos} />);
    todos.forEach((todo) => {
      expect(screen.getByText(todo)).toBeInTheDocument();
    });
  });

  test("Displays empty list when no todos", () => {
    render(<TodoList todos={[]} />);
    const listItems = screen.queryAllByRole("listitem");
    expect(listItems.length).toBe(0);
  });
});
``