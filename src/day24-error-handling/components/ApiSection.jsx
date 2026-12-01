import { useEffect, useState } from "react";
import { fetchPosts } from "../services/apiService";

function ApiSection() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadPosts = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await fetchPosts();
      setPosts(data);
    } catch (err) {
      setError(err.message || "Failed to load posts.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  return (
    <section className="section">
      <h2>API Error Handling</h2>
      <p className="section-description">
        Fetching posts with loading, success, error, and retry states.
      </p>

      {loading && <p className="status loading">Loading posts...</p>}

      {error && (
        <div className="status error">
          <p>{error}</p>
          <button onClick={loadPosts}>Retry</button>
        </div>
      )}

      {!loading && !error && (
        <div className="posts-grid">
          {posts.map((post) => (
            <article className="post-card" key={post.id}>
              <h3>{post.title}</h3>
              <p>{post.body}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default ApiSection;
