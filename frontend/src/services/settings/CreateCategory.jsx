import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { categoryApi } from "../../api/categoryApi"; // Make sure this exists

function CreateCategory({ isOpen, onClose }) {
  const [formData, setFormData] = useState({ name: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ name: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name) return alert("Please enter a category name");

    try {
      const categoryData = new FormData();
      categoryData.append("name", formData.name);

      await categoryApi.createCategory(categoryData);
      alert("Category created successfully");
      onClose(); // Close modal
      navigate("/admin/dashboard");
    } catch (error) {
      console.error("Error creating category:", error);
      alert("Failed to create category");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-96">
        <h2 className="text-xl font-semibold mb-4">Create Category</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Category Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-3 py-2 border rounded"
          />
          <div className="flex justify-end space-x-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateCategory;
