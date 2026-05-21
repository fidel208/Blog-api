import express from 'express';
import { getPublishedPosts, getPostById, createPost } from '../controllers/postController.js';

const router = express.Router();

router.get('/', getPublishedPosts);
router.get('/:id', getPostById);
router.post('/', createPost);

export default router;