import { useEffect, useState } from "react";
import axios from "../api/axios";

function Home() {
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState("");

  const fetchPosts = async () => {
    try {
      const res = await axios.get("/posts");
      setPosts(res.data);
    } catch (err) {
      console.error("Error fetching posts", err);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleCreatePost = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "/posts",
        { content: newPost },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setNewPost("");
      fetchPosts();
    } catch (err) {
      alert("Failed to create post");
    }
  };

  return (
    <div className="home-container">
      <h2>Public Feed</h2>

      {localStorage.getItem("token") && (
        <form onSubmit={handleCreatePost} className="create-post-form">
          <textarea
            placeholder="What's on your mind?"
            value={newPost}
            onChange={(e) => setNewPost(e.target.value)}
            required
          ></textarea>
          <button type="submit">Post</button>
        </form>
      )}

      {posts.length === 0 ? (
        <p>No posts found.</p>
      ) : (
        posts.map((post) => (
          <div key={post._id} className="post-card">
            <p className="post-content">{post.content}</p>
            <p className="post-meta">
              <strong>By:</strong> {post.author?.name || "Anonymous"}
            </p>
            <p className="post-meta">
              <i>{new Date(post.createdAt).toLocaleString()}</i>
            </p>
          </div>
        ))
      )}
    </div>
  );
}

export default Home;