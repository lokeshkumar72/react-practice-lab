import { useTasks } from "../context/TaskContext";
import Dashboard from "../components/Dashboard";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

function TaskManager() {
  const { tasks, addTask, deleteTask, toggleTask } = useTasks();

  return (
    <main className="app-container">
      <header className="app-header">
        <h1>Task Manager Pro</h1>
        <p>Organize your work. Achieve your goals.</p>
      </header>

      <Dashboard tasks={tasks} />

      <section className="tasks-section">
        <h2>Add a New Task</h2>
        <TaskForm onAddTask={addTask} />

        <div className="task-heading">
          <h2>My Tasks</h2>
          <span>{tasks.length} tasks</span>
        </div>

        <TaskList
          tasks={tasks}
          onToggle={toggleTask}
          onDelete={deleteTask}
        />
      </section>
    </main>
  );
}

export default TaskManager;
