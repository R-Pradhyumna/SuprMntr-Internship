import Post from "../models/Post.js";
import User from "../models/User.js";

// ==========================================
// CREATE: Add a new post
// ==========================================
export const createPost = async (req, res) => {
  try {
    const { title, content, authorId, tags } = req.body;

    // 1. Verify the author actually exists before creating the post
    const userExists = await User.findById(authorId);
    if (!userExists) {
      return res
        .status(404)
        .json({ success: false, message: "Author not found" });
    }

    // 2. Create the post
    const post = await Post.create({
      title,
      content,
      author: authorId,
      tags,
    });

    res.status(201).json({ success: true, data: post });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ==========================================
// READ: Get all posts (with Author details)
// ==========================================
export const getAllPosts = async (req, res) => {
  try {
    // .populate() replaces the 'author' ObjectId with the actual User document.
    // The second argument 'username email' tells Mongoose to ONLY fetch those specific fields (excluding passwords!)
    const posts = await Post.find({ isPublished: true })
      .populate("author", "username email")
      .sort({ createdAt: -1 }); // Newest first

    res.status(200).json({ success: true, count: posts.length, data: posts });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ==========================================
// READ: Get a single post by ID
// ==========================================
export const getPostById = async (req, res) => {
  try {
    // We can also increment the view count atomically while fetching!
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      { $inc: { views: 1 } }, // Increment views by 1
      { new: true },
    ).populate("author", "username");

    if (!post) {
      return res
        .status(404)
        .json({ success: false, message: "Post not found" });
    }

    res.status(200).json({ success: true, data: post });
  } catch (error) {
    res.status(500).json({ success: false, message: "Invalid Post ID" });
  }
};

// ==========================================
// UPDATE: Modify an existing post
// ==========================================
export const updatePost = async (req, res) => {
  try {
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }, // Return updated doc & run schema checks
    );

    if (!post) {
      return res
        .status(404)
        .json({ success: false, message: "Post not found" });
    }

    res.status(200).json({ success: true, data: post });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ==========================================
// DELETE: Remove a post
// ==========================================
export const deletePost = async (req, res) => {
  try {
    const post = await Post.findByIdAndDelete(req.params.id);

    if (!post) {
      return res
        .status(404)
        .json({ success: false, message: "Post not found" });
    }

    res
      .status(200)
      .json({ success: true, message: "Post permanently deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
