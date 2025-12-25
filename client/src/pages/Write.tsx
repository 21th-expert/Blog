import { useState } from "react";
import { useAppSelector } from "../app/hooks";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import "../styles/writePost.css";

const API_URL = "http://localhost:5000/api/posts";

const WritePost = () => {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");

    const { token, user } = useAppSelector((state) => state.auth);

    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!title || !description) {
            alert("Please fill all fields");
            return;
        }

        setLoading(true);
        setSuccess("");
        // 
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
                const err = await res.json();
                console.error("Backend error:", err);
                throw new Error(err.message || "Failed to publish");
            }

            setTitle("");
            setDescription("");
            setSuccess("Post published successfully 🎉");
        } catch (err) {
            alert("Publish failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <Header />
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

                    {success && <p className="success">{success}</p>}
                </form>
            </div>
        </div>
    );
};

export default WritePost;
