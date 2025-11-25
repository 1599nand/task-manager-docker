import { useState, useEffect } from "react";
import TaskList from "./components/TaskList";
import AddTask from "./components/AddTask";
import "./index.css";

const API = "http://localhost:8080/tasks";

function App() {
  const [tasks, setTasks] = useState([]);

  // dark mode initial
  useEffect(() => {
    document.body.classList.toggle("dark", localStorage.getItem("dark") === "true");
  }, []);

  const toggleTheme = () => {
    const enabled = !document.body.classList.contains("dark");
    document.body.classList.toggle("dark", enabled);
    localStorage.setItem("dark", enabled);
  };

  useEffect(() => {
    fetch(API)
      .then(res => res.json())
      .then(data => setTasks(data));
  }, []);

  const addTask = (task) => {
    fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(task)
    })
      .then(res => res.json())
      .then(newTask => setTasks([...tasks, newTask]));
  };

  const markDone = (id) => {
    fetch(`${API}/${id}/complete`, { method: "PUT" })
      .then(() => {
        setTasks(tasks.map(t => 
          t.id === id ? { ...t, completed: true } : t
        ));
      });
  };

  const deleteTask = (id) => {
    fetch(`${API}/${id}`, { method: "DELETE" })
      .then(() => {
        setTasks(tasks.filter(t => t.id !== id));
      });
  };

  return (
    <div className="app-container fade-in">
      <div className="navbar">
        <h1 className="app-title">Task Manager</h1>
        <button className="theme-toggle" onClick={toggleTheme}>
          🌙 / ☀️
        </button>
      </div>

      <AddTask addTask={addTask} />
      <TaskList tasks={tasks} markDone={markDone} deleteTask={deleteTask} />
    </div>
  );
}

export default App;
