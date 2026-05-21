import express from 'express';
// 1. Only import the createComment function that actually exists
import { createComment } from '../controllers/commentController.js'; 

const router = express.Router();

// 2. Only handle the POST request to create a comment
router.post('/:postId', createComment);

export default router;