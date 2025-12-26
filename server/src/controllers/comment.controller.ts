import { Request, Response } from "express";
import Comment from "../models/comment";

export const getComments = async (req: Request, res: Response) => {
  const comments = await Comment.find({ post: req.params.postId })
    .populate("author", "username")
    .sort({ createdAt: -1 });

  res.json(comments);
};

export const createComment = async (req: Request, res: Response) => {
  const { text } = req.body;

  if (!text) {
    return res.status(400).json({ message: "Comment required" });
  }

  const comment = await Comment.create({
    post: req.params.postId,
    author: req.user!.id,
    text,
  });

  const populated = await comment.populate("author", "username");
  res.status(201).json(populated);
};
