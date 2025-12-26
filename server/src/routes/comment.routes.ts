import { Router } from "express";
import {authMiddleware} from "../middleware/auth.middleware";
import {
  getComments,
  createComment,
} from "../controllers/comment.controller";

const router = Router();

router.get("/:postId", getComments);
router.post("/:postId", authMiddleware, createComment);

export default router;
