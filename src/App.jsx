import React, { useState } from 'react'
import './App.css'

function App() {
const [inputValue, setInputValue] = useState ("");
const [tasks, setTasks] = useState ([]);
  const addTask = () => {
    if (inputValue.trim() === "") return; // Don't add empty tasks

    // Add new task to the existing array
    setTasks([...tasks, inputValue])

    // Clear the input box
    setInputValue("")
  }

  //delete
  const deleteTask = (indexToDelete) => {
  // Create a new array excluding the item at the specific index
  const newTasks = tasks.filter((_, index) => index !== indexToDelete);
  setTasks(newTasks);
};


  return (
    <div className="app-container">
  <h1>TaskMaster 🚀</h1>

  {/* Input Section */}
  <div className="input-group">
    <input
      type="text"
      placeholder="Enter a task..."
      value={inputValue}
      onChange={(e) => setInputValue(e.target.value)} // fixed
      onKeyDown={(e) => e.key === "Enter" && addTask()} // optional: Enter key
    />
    <button onClick={addTask}>Add</button>
  </div>

  {/* Task List */}
  <ul>
    {tasks.map((task, index) => (
      <li key={index}>
        {task}
        <button
          className="delete-btn"
          onClick={() => deleteTask(index)}
        >
          Delete
        </button>
      </li>
    ))}
  </ul>

  {/* Task Count */}
  <p>You have {tasks.length} pending tasks.</p>
</div>

  )
}

export default App
