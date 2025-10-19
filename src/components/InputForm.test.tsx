import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import InputForm from "./InputForm";

describe("InputForm", () => {
  test("Add button is disabled when input is empty", () => {
    render(<InputForm onAdd={jest.fn()} onReset={jest.fn()} />);
    const addButton = screen.getByDisplayValue("Add");
    expect(addButton).toBeDisabled();
  });

  test("Add button is enabled when input is not empty", () => {
    render(<InputForm onAdd={jest.fn()} onReset={jest.fn()} />);
    const input = screen.getByPlaceholderText("Enter your task");
    fireEvent.change(input, { target: { value: "Buy milk" } });
    const addButton = screen.getByDisplayValue("Add");
    expect(addButton).not.toBeDisabled();
  });

  test("Calls onAdd with input value and clears input", () => {
    const onAddMock = jest.fn();
    render(<InputForm onAdd={onAddMock} onReset={jest.fn()} />);
    const input = screen.getByPlaceholderText("Enter your task");
    const addButton = screen.getByDisplayValue("Add");

    fireEvent.change(input, { target: { value: "Buy eggs" } });
    fireEvent.click(addButton);

    expect(onAddMock).toHaveBeenCalledWith("Buy eggs");
    expect(input).toHaveValue("");
  });

  test("Calls onReset when reset button is clicked", () => {
    const onResetMock = jest.fn();
    render(<InputForm onAdd={jest.fn()} onReset={onResetMock} />);
    const resetButton = screen.getByDisplayValue("Reset");
    fireEvent.click(resetButton);
    expect(onResetMock).toHaveBeenCalled();
  });
});
``