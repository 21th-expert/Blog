import { Router } from "express";
import {
  getAllPosts,
  likePost,
  dislikePost,
} from "../controllers/post.controller";

const router = Router();

router.get("/", getAllPosts);
router.put("/:id/like", likePost);
router.put("/:id/dislike", dislikePost);

export default router;
