import { Request, Response } from "express";
import { Types } from "mongoose";
import { AuthRequest } from "../middleware/auth.middleware";
import {Post} from "../models/post.model";
import { log } from "node:console";

export const getPosts = async (_req: Request, res: Response) => {
  const posts = await Post.find()
    .populate("author", "_id username") // ✅ REQUIRED
    .populate("likes", "_id username")
    .populate("dislikes", "_id username")
    .sort({ createdAt: -1 });

  const safePosts = posts.map((post) => ({
    ...post.toObject(),
    likes: Array.isArray(post.likes) ? post.likes : [],
    dislikes: Array.isArray(post.dislikes) ? post.dislikes : [],
    author: post.author ?? null, // 🔒 SAFE
  }));

  res.json(safePosts);
};


export const likePost = async (req: AuthRequest, res: Response) => {
  const post = await Post.findById(req.params.id);
  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  const userId = req.userId; // ✅ FIX HERE
  if (!userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const userObjectId = new Types.ObjectId(userId);

  // remove from dislikes
  post.dislikes = post.dislikes.filter(
    (id: Types.ObjectId) => !id.equals(userObjectId)
  );

  // toggle like
  const hasLiked = post.likes.some((id) =>
    id.equals(userObjectId)
  );

  if (hasLiked) {
    post.likes = post.likes.filter(
      (id: Types.ObjectId) => !id.equals(userObjectId)
    );
  } else {
    post.likes.push(userObjectId);
  }

  await post.save();
  res.json(post);
};

export const dislikePost = async (req: AuthRequest, res: Response) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: "Post not found" });

  const userId = req.userId;
  if (!userId) return res.status(401).json({ message: "Unauthorized" });

  const userObjectId = new Types.ObjectId(userId);

  post.likes = post.likes.filter(
    (id: Types.ObjectId) => !id.equals(userObjectId)
  );

  const hasDisliked = post.dislikes.some((id) =>
    id.equals(userObjectId)
  );

  if (hasDisliked) {
    post.dislikes = post.dislikes.filter(
      (id: Types.ObjectId) => !id.equals(userObjectId)
    );
  } else {
    post.dislikes.push(userObjectId);
  }

  await post.save();
  res.json(post);
};

// export const createPost = async (req: Request, res: Response) => {
//   try {
//     const { title, description } = req.body;
//     console.log(req.body,"rqrq");
    
//     // if (!title || !description) {
//     //   return res.status(400).json({ message: "Missing fields" });
//     // }

//     console.log('USER: ', req);
    
//     // comes from auth middleware
//     const userId = req.user!.id;
//     console.log(userId, "usss");
    
//     const newPost = await Post.create({
//       title,
//       description,
//       author: userId,
//       likes: [],
//       dislikes: [],
//     });

//     res.status(201).json(newPost);
//   } catch (err) {
//     res.status(500).json({ message: "Create post failed" });
//   }
// };

export const createPost = async (req: Request, res: Response) => {
  try {
    const { title, description } = req.body;

    if (!title || !description) {
      return res.status(400).json({ message: "Missing fields" });
    }

    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const post = await Post.create({
      title,
      description,
      author: req.user.id, // ✅ STRING OK
    });

    res.status(201).json(post);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};