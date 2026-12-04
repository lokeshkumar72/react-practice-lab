import { useState } from "react";
import {
  useCounter,
  useLocalStorage,
  useDebounce,
  useFetch,
} from "../hooks";
import "./CustomHooksDemo.css";

function CustomHooksDemo() {
  const { count, increment, decrement, reset } = useCounter(0);

  const [name, setName] = useLocalStorage("day27-name", "");
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 500);

  const {
    data: users,
    loading,
    error,
    refetch,
  } = useFetch("https://jsonplaceholder.typicode.com/users");

  const filteredUsers = users?.filter((user) =>
    user.name.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  return (
    <main className="hooks-page">
      <header className="hooks-header">
        <h1>React Custom Hooks</h1>
        <p>Day 27 - React Practice Lab</p>
      </header>

      <section className="hooks-section">
        <h2>1. useCounter</h2>
        <div className="hooks-card counter-card">
          <h3>{count}</h3>
          <div className="hooks-actions">
            <button onClick={decrement}>Decrement</button>
            <button onClick={reset}>Reset</button>
            <button onClick={increment}>Increment</button>
          </div>
        </div>
      </section>

      <section className="hooks-section">
        <h2>2. useLocalStorage</h2>
        <div className="hooks-card">
          <label htmlFor="saved-name">Enter your name</label>
          <input
            id="saved-name"
            type="text"
            placeholder="Type your name..."
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
          <p className="hooks-note">
            Your name is saved automatically and remains after refresh.
          </p>
          <p>Saved name: <strong>{name || "No name entered"}</strong></p>
        </div>
      </section>

      <section className="hooks-section">
        <h2>3. useDebounce</h2>
        <div className="hooks-card">
          <label htmlFor="user-search">Search users by name</label>
          <input
            id="user-search"
            type="text"
            placeholder="Start typing a name..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <p className="hooks-note">
            Search updates after you stop typing for 500ms.
          </p>
          <p>Debounced value: <strong>{debouncedSearch || "Waiting for input..."}</strong></p>
        </div>
      </section>

      <section className="hooks-section">
        <div className="hooks-title-row">
          <h2>4. useFetch</h2>
          <button onClick={refetch} disabled={loading}>
            {loading ? "Loading..." : "Refresh Users"}
          </button>
        </div>

        <div className="hooks-card">
          {loading && <p>Loading users...</p>}
          {error && <p className="hooks-error">{error}</p>}

          {!loading && !error && (
            <>
              <p className="hooks-note">
                Showing {filteredUsers.length} of {users.length} users.
              </p>

              <div className="users-grid">
                {filteredUsers.map((user) => (
                  <article className="user-card" key={user.id}>
                    <h3>{user.name}</h3>
                    <p>{user.email}</p>
                    <p>{user.company.name}</p>
                  </article>
                ))}

                {filteredUsers.length === 0 && (
                  <p>No users found.</p>
                )}
              </div>
            </>
          )}
        </div>
      </section>
    </main>
  );
}

export default CustomHooksDemo;
