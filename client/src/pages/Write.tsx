import { useState } from "react";
import { useAppSelector } from "../app/hooks";
import { useNavigate } from "react-router-dom";
import "../styles/writePost.css";

const API_URL = "http://localhost:5000/api/posts";

const WritePost = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const { token } = useAppSelector((state) => state.auth);
  const navigate = useNavigate();
  
  const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      
      if (!title || !description) {
          alert("Please fill all fields");
          return;
        }
        
        setLoading(true);
        console.log(title, description,"data");

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title, description }),
      });

      if (!res.ok) {
        throw new Error("Failed to publish");
      }

      // ✅ CLEAR FORM
      setTitle("");
      setDescription("");

      // ✅ OPTIONAL: go back to posts page
      navigate("/");
    } catch (err) {
      alert("Publish failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="write-container">
      <h1 className="write-title">Write a New Post</h1>

      <form className="write-form" onSubmit={handleSubmit}>
        <input
          className="write-input"
          placeholder="Post title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          name="title"
        />

        <textarea
          className="write-textarea"
          placeholder="Write your story..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          name="description"
        />

        <button className="publish-btn" disabled={loading}>
          {loading ? "Publishing..." : "Publish"}
        </button>
      </form>
    </div>
  );
};

export default WritePost;
