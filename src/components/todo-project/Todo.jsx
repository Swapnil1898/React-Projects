import React, { useState } from "react";
import "./Todo.css";

const Todo = () => {
  const [task, setTask] = useState("");
  const [list, setList] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;

    setList([...list, task]);
    setTask("");
  };

  const deleteTask = (index) => {
    const updated = list.filter((_, i) => i !== index);
    setList(updated);
  };

  return (
    <div className="todo-container">
      <h2>Todo List</h2>

      <div className="input-box">
        <input
          type="text"
          placeholder="Enter task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button onClick={addTask}>Add</button>
      </div>

      <ul className="todo-list">
        {list.map((item, index) => (
          <li key={index} className="todo-item">
            <span>{item}</span>
            <button className="delete-btn" onClick={() => deleteTask(index)}>
              X
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Todo;
