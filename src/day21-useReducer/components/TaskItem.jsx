function TaskItem({ task, dispatch }) {
  const handleToggle = () => {
    dispatch({
      type: "TOGGLE_TASK",
      payload: task.id,
    });
  };

  const handleDelete = () => {
    dispatch({
      type: "DELETE_TASK",
      payload: task.id,
    });
  };

  return (
    <div className={`task-item ${task.completed ? "completed" : ""}`}>
      <span>{task.title}</span>

      <div className="task-actions">
        <button onClick={handleToggle}>
          {task.completed ? "Undo" : "Complete"}
        </button>

        <button onClick={handleDelete}>Delete</button>
      </div>
    </div>
  );
}

export default TaskItem;
