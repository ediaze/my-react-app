import React, { useState } from "react";

interface InputFormProps {
  onAdd: (task: string) => void;
  onReset: () => void;
}

const InputForm: React.FC<InputFormProps> = ({ onAdd, onReset }) => {
  const [input, setInput] = useState("");

  const handleAdd = () => {
    if (input.trim()) {
      onAdd(input.trim());
      setInput("");
    }
  };

  const handleReset = () => {
    onReset();
  };

  return (
    <div className="input-form">
      <input
        type="text"
        placeholder="Enter your task"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <input
        type="button"
        value="Add"
        onClick={handleAdd}
        disabled={!input.trim()}
      />
      <input
        type="button"
        value="Reset"
        onClick={handleReset}
      />
    </div>
  );
};

export default InputForm;