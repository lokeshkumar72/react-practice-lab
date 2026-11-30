import "./App.css";
import { useEffect, useState } from "react";
import { fetchUsers } from "./services/userService";
import UserCard from "./components/UserCard";
import SearchBar from "./components/SearchBar";
import Loader from "./components/Loader";
import ErrorMessage from "./components/ErrorMessage";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const loadUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await fetchUsers();
      setUsers(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <main className="app-container">
      <header className="app-header">
        <h1>React User Directory</h1>
        <p>Explore users fetched from a public REST API.</p>
      </header>

      <section className="directory-section">
        <div className="section-heading">
          <h2>Our Users</h2>
          <span>{filteredUsers.length} Users</span>
        </div>

        <SearchBar
          searchTerm={searchTerm}
          onSearch={setSearchTerm}
        />

        {loading ? (
          <Loader />
        ) : error ? (
          <ErrorMessage message={error} onRetry={loadUsers} />
        ) : filteredUsers.length > 0 ? (
          <div className="users-grid">
            {filteredUsers.map((user) => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>
        ) : (
          <p className="empty-message">No users found.</p>
        )}
      </section>
    </main>
  );
}

export default App;

