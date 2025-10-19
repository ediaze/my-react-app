import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

describe("App Component", () => {
  test("renders the app title", () => {
    render(<App />);
    expect(screen.getByText("My Todo List")).toBeInTheDocument();
  });

  test("adds a todo item to the list", () => {
    render(<App />);
    const input = screen.getByPlaceholderText("Enter your task");
    const addButton = screen.getByDisplayValue("Add");

    fireEvent.change(input, { target: { value: "Learn React" } });
    fireEvent.click(addButton);

    expect(screen.getByText("Learn React")).toBeInTheDocument();
  });

  test("adds multiple todo items", () => {
    render(<App />);
    const input = screen.getByPlaceholderText("Enter your task");
    const addButton = screen.getByDisplayValue("Add");

    const tasks = ["Task 1", "Task 2", "Task 3"];
    tasks.forEach((task) => {
      fireEvent.change(input, { target: { value: task } });
      fireEvent.click(addButton);
    });

    tasks.forEach((task) => {
      expect(screen.getByText(task)).toBeInTheDocument();
    });
  });

  test("resets the todo list", () => {
    render(<App />);
    const input = screen.getByPlaceholderText("Enter your task");
    const addButton = screen.getByDisplayValue("Add");
    const resetButton = screen.getByDisplayValue("Reset");

    fireEvent.change(input, { target: { value: "Temporary Task" } });
    fireEvent.click(addButton);

    expect(screen.getByText("Temporary Task")).toBeInTheDocument();

    fireEvent.click(resetButton);

    expect(screen.queryByText("Temporary Task")).not.toBeInTheDocument();
  });
});