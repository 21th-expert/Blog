import { Request, Response } from "express";
import Post from "../models/post.model";

export const getAllPosts = async (req: Request, res: Response) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.status(200).json(posts);
  } catch {
    res.status(500).json({ message: "Failed to fetch posts" });
  }
};
/**
 * LIKE a post
 */
export const likePost = async (req: Request, res: Response) => {
  const { userId } = req.body;
  const { id: postId } = req.params;

  if (!userId) {
    return res.status(400).json({ message: "userId is required" });
  }

  const post = await Post.findById(postId);
  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  // Remove dislike
  post.dislikes = post.dislikes.filter(
    (id) => id.toString() !== userId
  );

  // Toggle like
  if (post.likes.some((id) => id.toString() === userId)) {
    post.likes = post.likes.filter(
      (id) => id.toString() !== userId
    );
  } else {
    post.likes.push(userId);
  }

  await post.save();
  res.status(200).json(post);
};

/**
 * DISLIKE a post
 */
export const dislikePost = async (req: Request, res: Response) => {
  const { userId } = req.body;
  const { id: postId } = req.params;

  if (!userId) {
    return res.status(400).json({ message: "userId is required" });
  }

  const post = await Post.findById(postId);
  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  // Remove like
  post.likes = post.likes.filter(
    (id) => id.toString() !== userId
  );

  // Toggle dislike
  if (post.dislikes.some((id) => id.toString() === userId)) {
    post.dislikes = post.dislikes.filter(
      (id) => id.toString() !== userId
    );
  } else {
    post.dislikes.push(userId);
  }

  await post.save();
  res.status(200).json(post);
};
