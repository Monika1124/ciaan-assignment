const Post = require("../models/Post");

exports.createPost = async (req, res) => {
  try {
    const post = await Post.create({
      content: req.body.content,
      author: req.user,
    });
    res.json(post);
  } catch (err) {
    res.status(500).json({ message: "Failed to create post" });
  }
};

exports.getPosts = async (req, res) => {
  try {
    const posts = await Post.find()
      .sort({ createdAt: -1 })
      .populate("author", "name");
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: "Failed to get posts" });
  }
};
