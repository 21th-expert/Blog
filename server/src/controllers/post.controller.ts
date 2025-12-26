import { Request, Response } from "express";
import { Types } from "mongoose";
import mongoose from "mongoose";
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


// export const likePost = async (
//   req: Request & { user?: { id: string } },
//   res: Response
// ): Promise<void> => {
//   try {
//     if (!req.user) {
//       res.status(401).json({ message: "Unauthorized" });
//       return;
//     }

//     const post = await Post.findById(req.params.id);
//     if (!post) {
//       res.status(404).json({ message: "Post not found" });
//       return;
//     }

//     const userId = new mongoose.Types.ObjectId(req.user!.id);

//     // remove dislike
//     post.dislikes = post.dislikes.filter(
//       (id) => !id.equals(userId)
//     );

//     const alreadyLiked = post.likes.some((id) =>
//       id.equals(userId)
//     );

//     if (alreadyLiked) {
//       post.likes = post.likes.filter(
//         (id) => !id.equals(userId)
//       );
//     } else {
//       post.likes.push(userId);
//     }

//     await post.save();

//     res.json(post);
//   } catch (err) {
//     res.status(500).json({ message: "Server error" });
//   }
// };

export const likePost = async (req: AuthRequest, res: Response) => {
  
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: "Post not found" });

  const userId = req.user!.id;

  post.dislikes = post.dislikes.filter(
    (id) => id.toString() !== userId
  );

  if (!post.likes.some((id) => id.toString() === userId)) {
    post.likes.push(userId as any);
  }

  await post.save();
  res.json(post);
};

export const dislikePost = async (req: AuthRequest, res: Response) => {
  console.log(req.params.id,"idididid");
  
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: "Post not found" });

  const userId = req.user!.id;
  console.log('USERID', userId);
  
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

export const createPost = async (req: Request, res: Response) => {
  try {
    const { title, description } = req.body;
    console.log(req.body,"rqrq");
    
    // if (!title || !description) {
    //   return res.status(400).json({ message: "Missing fields" });
    // }

    console.log('USER: ', req);
    
    // comes from auth middleware
    const userId = req.user!.id;
    console.log(userId, "usss");
    
    const newPost = await Post.create({
      title,
      description,
      author: userId,
      likes: [],
      dislikes: [],
    });

    res.status(201).json(newPost);
  } catch (err) {
    res.status(500).json({ message: "Create post failed" });
  }
};

export const getPostById = async (req: Request, res: Response) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate("author", "username")
      .populate("likes", "_id")
      .populate("dislikes", "_id");

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.json(post);
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};
