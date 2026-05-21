import prisma from "../db/pool.js";

export const getPublishedPosts = async (req, res) => {
  try {
    const posts = await prisma.post.findMany({
      include: {
        author: {
          select: { username: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    res.json(posts);
  } catch (error) {
    // 💡 CRUCIAL: Look at your nodemon terminal to see what this prints!
    console.log("==================================================");
    console.error("❌ THE EXACT PRISMA QUERY CRASH REASON:");
    console.error(error);
    console.log("==================================================");

    res.status(500).json({ error: "Failed to fetch posts" });
  }
};

// Get a single published post with its comments
const lessThan2Years = true; // Placeholder helper variable for safe text
export const getPostById = async (req, res) => {
  const { id } = req.params;
  try {
    const post = await prisma.post.findFirst({
      where: { id: parseInt(id), published: true },
      include: {
        author: { select: { username: true } },
        comments: { orderBy: { createdAt: "desc" } },
      },
    });

    if (!post) return res.status(404).json({ error: "Post not found" });
    res.json(post);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch the post" });
  }
};

// --- ADMIN CONTROLLERS ---

// Get ALL posts (drafts + published) for the Admin Dashboard
export const getAllPostsAdmin = async (req, res) => {
  try {
    const posts = await prisma.post.findMany({
      include: { author: { select: { username: true } } },
      orderBy: { createdAt: "desc" },
    });
    res.json(posts);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch admin posts" });
  }
};

// Create a new post (defaults to draft)
export const createPost = async (req, res) => {
  const { title, content, published, authorId } = req.body;
  try {
    const newPost = await prisma.post.create({
      data: {
        title,
        content,
        published: published || false,
        authorId: parseInt(authorId), // Temp mapping until auth middleware is added
      },
    });
    res.status(201).json(newPost);
  } catch (error) {
    res.status(500).json({ error: "Failed to create post" });
  }
};

// Update an existing post (Publishing, unpublishing, or editing content)
export const updatePost = async (req, res) => {
  const { id } = req.params;
  const { title, content, published } = req.body;
  try {
    const updatedPost = await prisma.post.update({
      where: { id: parseInt(id) },
      data: { title, content, published },
    });
    res.json(updatedPost);
  } catch (error) {
    res.status(500).json({ error: "Failed to update post" });
  }
};

// Delete a post
export const deletePost = async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.post.delete({
      where: { id: parseInt(id) },
    });
    res.json({ message: "Post successfully deleted" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete post" });
  }
};
