import { useEffect, useState } from "react";
import type { Post } from "../features/post/post";
import "../styles/postList.css";

const API_URL = "http://localhost:5000/api/posts";

// TEMP userId (later comes from auth)
const CURRENT_USER_ID = "123456789";

const PostList = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchPosts = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setPosts(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleLike = async (postId: string) => {
    await fetch(`${API_URL}/${postId}/like`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: CURRENT_USER_ID }),
    });

    fetchPosts();
  };

  const handleDislike = async (postId: string) => {
    await fetch(`${API_URL}/${postId}/dislike`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: CURRENT_USER_ID }),
    });

    fetchPosts();
  };

  if (loading) {
    return <div className="loading">Loading posts...</div>;
  }

  return (
    <div className="post-list">
      <h1 className="title">Blog Posts</h1>

      <div className="post-grid">
        {posts.map((post) => (
          <div key={post._id} className="post-card">
            <h2>{post.title}</h2>
            <p className="desc">{post.description}</p>

            <div className="meta">
              <span>✍ {post.author}</span>
              <span>
                {new Date(post.createdAt).toLocaleDateString()}
              </span>
            </div>

            <div className="actions">
              <button
                className={`like-btn ${
                  post.likes.includes(CURRENT_USER_ID) ? "active" : ""
                }`}
                onClick={() => handleLike(post._id)}
              >
                👍 {post.likes.length}
              </button>

              <button
                className={`dislike-btn ${
                  post.dislikes.includes(CURRENT_USER_ID) ? "active" : ""
                }`}
                onClick={() => handleDislike(post._id)}
              >
                👎 {post.dislikes.length}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PostList;
