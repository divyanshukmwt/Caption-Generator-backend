const postmodel = require('../models/post.model');
const { v4: uuidv4 } = require('uuid');
const generateCaption = require('../service/ai.service');
const uploadFile = require('../service/storage.service');

async function createPostController(req, res) {
  try {
    const file = req.file;
    if (!file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    console.log("file received", file.originalname);

    // Convert buffer to base64
    const base64ImageFile = Buffer.from(file.buffer).toString('base64');

    // Generate caption using AI service
    const caption = await generateCaption(base64ImageFile);

    // Upload file to your storage (e.g., Cloudinary, S3)
    const result = await uploadFile(file.buffer, uuidv4());

    // Save post in database
    const post = await postmodel.create({
      image: result.url,
      caption: caption,
      user: req.user._id,
    });

    // Respond with created post
    res.status(201).json({
      success: true,
      message: "Post created successfully",
      post,
    });
  } catch (error) {
    console.error("Error in createPostController:", error);

    // Send clean JSON error instead of [object Object]
    res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
}

module.exports = {
  createPostController,
};
