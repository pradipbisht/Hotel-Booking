import { useMutation, useQuery } from "@tanstack/react-query";
import React, { useState } from "react";
import { categoryApi } from "../../api/categoryApi";
import { postApi } from "../../api/postApi";
import { useNavigate } from "react-router-dom";

function CreatePost() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    hotelLocation: "",
    nearArea: "",
    facilities: [],
    guest: 1,
    price: 99,
    isAvailable: true,
  });

  const [ImageTrackList, setImageTrackList] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const navigate = useNavigate();

  const { data: categoriesData } = useQuery({
    queryKey: ["categories"],
    queryFn: categoryApi.getAllCategory,
  });

  const createPostMutation = useMutation({
    mutationFn: postApi.createHotel,
    onSuccess: () => {
      navigate("/");
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (ImageTrackList.length !== 3) {
      alert("Please upload 3 images");
      return;
    }

    const formDataToSend = new FormData();
    Object.keys(formData).forEach((key) => {
      formDataToSend.append(key, formData[key]);
    });

    ImageTrackList.forEach((image) => {
      formDataToSend.append("images", image);
    });

    createPostMutation.mutate(formDataToSend);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 3) {
      alert("You can only upload up to 3 images");
      return;
    }
    setImageTrackList(files);
    // Generate image previews
    const previews = files.map((file) => URL.createObjectURL(file));
    setImagePreviews(previews);
  };

  const categories = categoriesData?.categories || [];

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white shadow-xl rounded-2xl mt-8 mb-8">
      <button
        className="text-blue-600 hover:underline mb-4 font-medium flex items-center gap-1"
        onClick={() => navigate("/")}
        type="button">
        <svg
          className="w-4 h-4 inline-block"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 19l-7-7 7-7"
          />
        </svg>
        Back to Home
      </button>
      <h1 className="text-3xl font-bold mb-6 text-gray-800 text-center">
        Create a New Hotel Post
      </h1>
      <form className="space-y-6" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-gray-700 font-semibold mb-1">
              Hotel Title
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
              placeholder="Enter hotel title"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-semibold mb-1">
              Location
            </label>
            <input
              type="text"
              name="hotelLocation"
              value={formData.hotelLocation}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
              placeholder="Enter location"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-gray-700 font-semibold mb-1">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
              placeholder="Describe your hotel"
              rows={3}
            />
          </div>
          <div>
            <label className="block text-gray-700 font-semibold mb-1">
              Category
            </label>
            <select
              name="category"
              required
              value={formData.category}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none">
              <option value="">Select Category</option>
              {categories.map((category) => (
                <option key={category._id} value={category._id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-gray-700 font-semibold mb-1">
              Max Guests
            </label>
            <input
              type="number"
              name="guest"
              value={formData.guest}
              min="1"
              max="20"
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
              placeholder="Number of guests"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-semibold mb-1">
              Price Per Night ($)
            </label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
              placeholder="Price per night"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-semibold mb-1">
              Facilities{" "}
              <span className="text-xs text-gray-400">(comma separated)</span>
            </label>
            <input
              type="text"
              name="facilities"
              value={formData.facilities}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
              placeholder="e.g. Wifi, Pool, Parking"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-semibold mb-1">
              Near Area{" "}
              <span className="text-xs text-gray-400">(comma separated)</span>
            </label>
            <input
              type="text"
              name="nearArea"
              value={formData.nearArea}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
              placeholder="e.g. Beach, Mall, Airport"
            />
          </div>
          <div className="flex items-center gap-2 mt-2">
            <input
              type="checkbox"
              name="isAvailable"
              checked={formData.isAvailable}
              onChange={handleChange}
              className="h-5 w-5 text-blue-600 border-gray-300 rounded focus:ring-blue-400"
            />
            <label className="text-gray-700 font-semibold">Available</label>
          </div>
        </div>
        <div>
          <label className="block text-gray-700 font-semibold mb-1">
            Upload Images
          </label>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleImageChange}
            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
          />
          <p className="text-xs text-gray-400 mt-1">
            {ImageTrackList.length}/3 images selected
          </p>
          {/* Image previews */}
          <div className="flex gap-3 mt-3 flex-wrap">
            {imagePreviews.map((src, idx) => (
              <img
                key={idx}
                src={src}
                alt={`preview-${idx}`}
                className="w-24 h-24 object-cover rounded-lg border shadow"
              />
            ))}
          </div>
        </div>
        {createPostMutation.error && (
          <div className="text-red-600 bg-red-50 border border-red-200 rounded p-2">
            {createPostMutation.error?.response?.data?.message ||
              "Failed to create Post"}
          </div>
        )}
        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="px-4 py-2 rounded-lg border border-gray-300 bg-gray-50 hover:bg-gray-100 text-gray-700 font-semibold">
            Cancel
          </button>
          <button
            type="submit"
            disabled={createPostMutation.isPending}
            className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold shadow disabled:opacity-60">
            {createPostMutation.isPending ? "Creating..." : "Create Post"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreatePost;
