import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { Post } from "../features/post/post";
import { Comment } from "../features/comment/Comment";
import { useAppSelector } from "../app/hooks";
import "../styles/detail.css";

const API_POST = "http://localhost:5000/api/posts";
const API_COMMENT = "http://localhost:5000/api/comments";

const PostDetail = () => {
  const { id } = useParams();
  const { token } = useAppSelector((s) => s.auth);

  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [text, setText] = useState("");

  const fetchData = async () => {
    const p = await fetch(`${API_POST}/${id}`).then((r) => r.json());
    const c = await fetch(`${API_COMMENT}/${id}`).then((r) => r.json());
    setPost(p);
    setComments(c);
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  const submitComment = async () => {
    if (!text.trim()) return;

    await fetch(`${API_COMMENT}/${id}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ text }),
    });

    setText("");
    fetchData();
  };

  if (!post) return <p>Loading...</p>;

  return (
    <div className="detail-container">
      <h1>{post.title}</h1>
      <p className="author">
        by {post.author.username} ·{" "}
        {new Date(post.createdAt).toLocaleDateString()}
      </p>

      <p className="content">{post.description}</p>

      <h3>Comments</h3>

      {token && (
        <div className="comment-box">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Write a comment..."
          />
          <button onClick={submitComment}>Post</button>
        </div>
      )}

      <div className="comments">
        {comments.map((c) => (
          <div key={c._id} className="comment">
            <strong>{c.author.username}</strong>
            <p>{c.text}</p>
            <span>
              {new Date(c.createdAt).toLocaleDateString()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PostDetail;
