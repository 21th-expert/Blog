import { Router } from "express";
import {
  getPosts,
  likePost,
  dislikePost,
} from "../controllers/post.controller";
import { createPost } from "../controllers/post.controller";
import { getPostById } from "../controllers/post.controller";
import { authMiddleware } from "../middleware/auth.middleware";
// import { createComment } from "../controllers/comment.controller";
const router = Router();

router.get("/", getPosts);
router.put("/:id/like", authMiddleware,  likePost);
router.put("/:id/dislike", authMiddleware, dislikePost);
router.post("/",authMiddleware, createPost);
router.get("/:id", getPostById);
// router.post("/:postId", authMiddleware, createComment);

export default router;
