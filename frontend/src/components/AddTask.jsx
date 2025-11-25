import { useState } from "react";

function AddTask({ addTask }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const submit = (e) => {
    e.preventDefault();
    addTask({ title, description });
    setTitle("");
    setDescription("");
  };

  return (
    <form className="card fade-in" onSubmit={submit}>
      <input 
        placeholder="Task title" 
        value={title}
        onChange={e => setTitle(e.target.value)} 
        required 
      />

      <textarea 
        placeholder="Description"
        value={description}
        onChange={e => setDescription(e.target.value)}
        required
      />

      <button className="btn btn-primary">Add Task</button>
    </form>
  );
}

export default AddTask;


