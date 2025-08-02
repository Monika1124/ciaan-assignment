import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "../api/axios";

function Profile() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axios.get(`/users/${id}`).then((res) => {
      setUser(res.data.user);
      setPosts(res.data.posts);
    });
  }, [id]);

  if (!user) return <p>Loading...</p>;

  return (
    <div>
      <h2>{user.name}'s Profile</h2>
      <p><b>Email:</b> {user.email}</p>
      <p><b>Bio:</b> {user.bio}</p>
      <h3>Posts</h3>
      {posts.length === 0 ? <p>No posts</p> : posts.map((post) => (
        <div key={post._id} className="card">
          <p>{post.content}</p>
          <p><i>{new Date(post.createdAt).toLocaleString()}</i></p>
        </div>
      ))}
    </div>
  );
}

export default Profile;
