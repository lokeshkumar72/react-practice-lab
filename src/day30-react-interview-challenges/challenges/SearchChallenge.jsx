import { useState } from "react";

const users = [
  "Lokesh",
  "Rahul",
  "Amit",
  "Priya",
  "Sneha",
  "Vikas",
];

function SearchChallenge() {
  const [search, setSearch] = useState("");

  const filteredUsers = users.filter((user) =>
    user.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section>
      <h2>3. Search Filter Challenge</h2>

      <input
        type="text"
        placeholder="Search users..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      <ul>
        {filteredUsers.map((user) => (
          <li key={user}>{user}</li>
        ))}
      </ul>

      {filteredUsers.length === 0 && <p>No users found.</p>}
    </section>
  );
}

export default SearchChallenge;
