import { useEffect, useState } from "react";
import type { Post } from "../features/post/post";
import "../styles/postList.css";
import { useAppSelector } from "../app/hooks";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";


const API_URL = "http://localhost:5000/api/posts";

// TEMP (replace with auth later)
const CURRENT_USER_ID = "64f9c2a2b3e8a8e9f6c9b999";

const PostList = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const { user, token } = useAppSelector((state) => state.auth);
  const userId = user?._id;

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
    console.log("DISLIKE TOKEN:", token);

    if (!token) return;

    await fetch(`${API_URL}/${postId}/like`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    fetchPosts();
  };


  const handleDislike = async (postId: string) => {
    if (!token) return;

    await fetch(`${API_URL}/${postId}/dislike`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    fetchPosts();
  };

  const navigate = useNavigate();


  const goToDetail = (id: string) => {
    navigate(`/posts/${id}`);
  };

  if (loading) {
    return <div className="loading">Loading posts...</div>;
  }

  return (
    <div>
      <Header />
      <div className="post-list">
        <h1 className="title">Blog Posts</h1>
        <Link to="/write" className="write-btn">
          ✏️ Write Post
        </Link>
        <div className="post-grid">
          {posts.map((post) => {
            const likes = post.likes ?? [];
            const dislikes = post.dislikes ?? [];
            const hasLiked = post.likes.some(
              (u) => u._id === userId
            );

            const hasDisliked = post.dislikes.some(
              (u) => u._id === userId
            );

            return (
              <div onClick={() => goToDetail(post._id)} key={post._id} className="post-card">
                <p>{post.title}</p>
                <p className="desc">{post.description}</p>

                <div className="meta">
                  <span>{post.author?.username ?? "Unknown"}</span>
                  <span>
                    {new Date(post.createdAt).toLocaleDateString()}
                  </span>
                </div>

                <div className="actions">
                  <button
                    className={`like-btn ${hasLiked ? "active" : ""}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleLike(post._id);
                    }}                  >
                    👍 {likes.length}
                  </button>

                  <button
                    className={`dislike-btn ${hasDisliked ? "active" : ""}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDislike(post._id);
                    }}                  >
                    👎 {dislikes.length}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default PostList;
