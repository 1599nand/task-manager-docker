function TaskList({ tasks, markDone, deleteTask }) {
  return (
    <div>
      {tasks.length === 0 && (
        <p style={{ textAlign: "center", opacity: 0.6 }}>No tasks yet.</p>
      )}

      {tasks.map(task => (
        <div key={task.id} className="card fade-in">
          <h3 className={`task-title ${task.completed ? "task-completed" : ""}`}>
            {task.title}
          </h3>

          <p className="task-desc">{task.description}</p>

          <div className="task-actions">
            <button 
              className="btn btn-success"
              disabled={task.completed}
              onClick={() => markDone(task.id)}
            >
              {task.completed ? "Completed" : "Mark Done"}
            </button>

            <button 
              className="btn btn-danger"
              onClick={() => deleteTask(task.id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TaskList;

