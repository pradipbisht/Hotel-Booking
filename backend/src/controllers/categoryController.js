import Category from "../models/categoryModel.js";

const createCategory = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({ message: "Name is required" });
    }
    const existingCategory = await Category.findOne({ name });
    if (existingCategory) {
      return res.status(400).json({ message: "Category already exists" });
    }
    const newCategory = await new Category({
      name,
      slug: name.toLowerCase().replace(/ /g, "-"),
    }).save();
    res.status(201).send({
      success: true,
      message: "Category created successfully",
      category: newCategory,
    });
  } catch (error) {
    console.error("Error creating category:", error);
    res.status(500).send({
      success: false,
      error,
      message: "Server error",
    });
  }
};

const getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find({}).sort({ createdAt: -1 });
    res.status(200).send({
      success: true,
      message: "Categories fetched successfully",
      categories,
    });
  } catch (error) {
    console.error("Error fetching categories:", error);
    res.status(500).send({
      success: false,
      error,
      message: "Server error",
    });
  }
};

// update
const singleCategory = async (req, res) => {
  try {
  } catch (error) {}
};

export { createCategory, getAllCategories };
