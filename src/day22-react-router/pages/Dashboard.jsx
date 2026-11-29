import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <section className="page">
      <h1>Dashboard</h1>

      <p>Welcome to your React Router dashboard!</p>

      <div className="dashboard-grid">
        <div className="info-card">
          <h2>22</h2>
          <p>Learning Days</p>
        </div>

        <div className="info-card">
          <h2>React</h2>
          <p>Technology</p>
        </div>

        <div className="info-card">
          <h2>Active</h2>
          <p>Learning Status</p>
        </div>
      </div>

      <button onClick={() => navigate("/")}>Back to Home</button>
    </section>
  );
}

export default Dashboard;
