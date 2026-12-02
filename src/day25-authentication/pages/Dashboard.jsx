import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="dashboard">
      <Navbar />

      <main className="dashboard-content">
        <div className="dashboard-card">
          <h1>Welcome to Your Dashboard!</h1>

          <p>
            Hello, <strong>{user?.name}</strong>!
          </p>

          <p>You have successfully logged in to your React application.</p>

          <div className="user-info">
            <h3>Your Profile</h3>
            <p>Name: {user?.name}</p>
            <p>Email: {user?.email}</p>
            <p>Status: Authenticated</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
