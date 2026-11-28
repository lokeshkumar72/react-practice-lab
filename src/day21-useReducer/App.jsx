import { useReducer } from "react";
import taskReducer, { initialTasks } from "./reducers/taskReducer";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import "./App.css";

function App() {
  const [tasks, dispatch] = useReducer(taskReducer, initialTasks);

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;

  return (
    <div className="app-container">
      <div className="task-manager">
        <header className="app-header">
          <h1>My Task Manager</h1>
          <p>Manage your daily tasks with React useReducer</p>
        </header>

        <section className="task-stats">
          <div className="stat-card">
            <h3>{totalTasks}</h3>
            <p>Total Tasks</p>
          </div>

          <div className="stat-card">
            <h3>{completedTasks}</h3>
            <p>Completed</p>
          </div>

          <div className="stat-card">
            <h3>{pendingTasks}</h3>
            <p>Pending</p>
          </div>
        </section>

        <TaskForm dispatch={dispatch} />

        <section className="tasks-section">
          <h2>Your Tasks</h2>
          <TaskList tasks={tasks} dispatch={dispatch} />
        </section>
      </div>
    </div>
  );
}

export default App;
