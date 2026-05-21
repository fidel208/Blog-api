import prisma from '../db/pool.js';

// Create a comment on a specific post
export const createComment = async (req, res) => {
  const { postId } = req.params;
  const { content, authorName } = req.body;

  try {
    const newComment = await prisma.comment.create({
      data: {
        content,
        authorName: authorName || 'Anonymous',
        postId: parseInt(postId)
      }
    });
    res.status(201).json(newComment);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add comment' });
  }
};