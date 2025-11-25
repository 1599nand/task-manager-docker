function TaskItem({ task, onRefresh, summarizeTask, predictPriority }) {
  
  const handleSummary = async () => {
    const text = await summarizeTask(task.description || task.title);
    alert("AI Summary:\n" + text);
  };

  const handlePriority = async () => {
    const label = await predictPriority(task.description || task.title);
    alert("AI Priority:\n" + label);
  };

  return (
    <div style={{
      background: "white",
      padding: "16px",
      marginBottom: "14px",
      borderRadius: "10px",
      boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
    }}>
      <h3 style={{ margin: 0 }}>{task.title}</h3>
      <p style={{ color: "#555" }}>{task.description}</p>

      <div style={{ marginTop: "10px" }}>
        <button
          onClick={handleSummary}
          style={{ 
            padding: "8px 12px",
            marginRight: "8px",
            border: "none",
            background: "#2563eb",
            color: "white",
            borderRadius: "6px",
            cursor: "pointer"
          }}
        >
          AI Summarize
        </button>

        <button
          onClick={handlePriority}
          style={{ 
            padding: "8px 12px",
            border: "none",
            background: "#4b5563",
            color: "white",
            borderRadius: "6px",
            cursor: "pointer"
          }}
        >
          Predict Priority
        </button>
      </div>
    </div>
  );
}

export default TaskItem;

