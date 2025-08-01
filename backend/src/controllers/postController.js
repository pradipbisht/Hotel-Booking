import { cloudinary } from "../config/cloudnary.js";
import Post from "../models/postModel.js";

// Create a new post
const createPost = async (req, res) => {
  try {
    // Destructure fields from request body
    const {
      title,
      description,
      hotelLocation,
      category,
      isAvailable,
      guest,
      price,
      nearArea,
      facilities,
      images,
    } = req.body;

    // Get uploaded files from request
    const files = req.files?.images;

    // Validate required fields
    if (
      !title ||
      !description ||
      !hotelLocation ||
      !category ||
      !guest ||
      !price ||
      !nearArea ||
      !facilities ||
      typeof isAvailable === "undefined"
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Validate image count
    if (!files || files.length !== 3) {
      return res.status(400).json({
        message: "Please upload exactly 3 images",
      });
    }

    // Upload images to Cloudinary and get URLs
    const imageUrls = await Promise.all(
      files.map((file) =>
        cloudinary.uploader
          .upload(file.tempFilePath)
          .then((result) => result.secure_url)
          .catch((error) => {
            console.error("Error uploading image:", error);
            throw new Error("Image upload failed");
          })
      )
    );

    // Create new post document
    const newPost = new Post({
      title,
      description,
      hotelLocation,
      category,
      isAvailable,
      guest,
      price,
      nearArea,
      facilities,
      images: imageUrls,
    });

    // Save post to database
    await newPost.save();

    return res.status(201).json({
      success: true,
      message: "Post created successfully",
      post: newPost,
    });
  } catch (error) {
    console.error("Error creating post:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// Get all posts
const getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find();
    res.status(200).json({
      success: true,
      message: "Posts fetched successfully",
      posts,
    });
  } catch (error) {
    console.error("Error fetching posts:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error,
    });
  }
};

// Get a single post by ID
const getSinglePost = async (req, res) => {
  try {
    const { id } = req.params;
    const signlePost = await Post.findById(id);
    if (!signlePost) {
      return res.status(404).json({ message: "Post not found" });
    }
    res.status(200).json({
      success: true,
      message: "Post fetched successfully",
      post: signlePost,
    });
  } catch (error) {
    console.error("Error fetching post:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error,
    });
  }
};

// Update a post by ID
const updatePost = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      title,
      description,
      hotelLocation,
      category,
      isAvailable,
      guest,
      price,
      nearArea,
      facilities,
    } = req.body;

    const rawFiles = req.files?.images;
    const files = Array.isArray(rawFiles)
      ? rawFiles
      : rawFiles
      ? [rawFiles]
      : [];

    const post = await Post.findById(id);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    if (
      !title ||
      !description ||
      !hotelLocation ||
      !category ||
      !guest ||
      !price ||
      !nearArea ||
      !facilities ||
      typeof isAvailable === "undefined"
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }

    let imageUrls = post.images;

    // If exactly 3 new images are uploaded
    if (files.length === 3) {
      // Delete old images from Cloudinary
      await Promise.all(
        post.images.map((url) => {
          const publicId = url.split("/").pop().split(".")[0];
          return cloudinary.uploader.destroy(publicId);
        })
      );

      // Upload new images
      imageUrls = await Promise.all(
        files.map((file) =>
          cloudinary.uploader
            .upload(file.tempFilePath)
            .then((result) => result.secure_url)
        )
      );
    }

    const updatedPost = await Post.findByIdAndUpdate(
      id,
      {
        title,
        hotelLocation,
        description,
        category,
        guest,
        price,
        isAvailable,
        facilities: Array.isArray(facilities)
          ? facilities
          : facilities.split(",").map((f) => f.trim()),
        nearArea: Array.isArray(nearArea)
          ? nearArea
          : nearArea.split(",").map((n) => n.trim()),
        images: imageUrls,
      },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "Post updated successfully",
      post: updatedPost,
    });
  } catch (error) {
    console.error("Error updating post:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// Delete a post by ID
const deletePost = async (req, res) => {
  try {
    const { id } = req.params;
    // Find the post to delete
    const post = await Post.findById(id);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }
    // Delete all images from Cloudinary
    await Promise.all(
      post.images.map((url) => {
        const publicId = url.split("/").pop().split(".")[0];
        return cloudinary.uploader.destroy(publicId);
      })
    );
    // Delete post from database
    await Post.findByIdAndDelete(id);
    res.status(200).json({ message: "Post deleted successfully" });
  } catch (error) {
    console.error("Error deleting post:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// Export all controller functions
export { createPost, getAllPosts, getSinglePost, updatePost, deletePost };
