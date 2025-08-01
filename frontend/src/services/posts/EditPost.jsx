import React, { useEffect, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { categoryApi } from "../../api/categoryApi";
import { postApi } from "../../api/postApi";
import Modal from "./Modal";

const EditHotelModal = ({ isOpen, onClose, hotelId }) => {
  const [formData, setFormData] = useState({
    title: "",
    hotelLocation: "",
    description: "",
    category: "",
    guest: 1,
    price: 100,
    isAvailable: true,
    facilities: "",
    nearArea: "",
  });
  const [images, setImages] = useState([]);

  const { data: categoryData } = useQuery({
    queryKey: ["categories"],
    queryFn: categoryApi.getAllCategory,
  });

  const { data: hotelData } = useQuery({
    queryKey: ["hotel", hotelId],
    queryFn: () => postApi.getSingleHotel(hotelId),
    enabled: isOpen,
  });

  const updateHotel = useMutation({
    mutationFn: (formData) => postApi.updatePost(hotelId, formData),
    onSuccess: () => {
      onClose();
    },
  });

  useEffect(() => {
    if (hotelData?.post) {
      const hotel = hotelData.post;
      setFormData({
        title: hotel.title || "",
        hotelLocation: hotel.hotelLocation || "",
        description: hotel.description || "",
        category: hotel.category?._id || hotel.category || "",
        guest: hotel.guest || 1,
        price: hotel.price || 100,
        isAvailable: hotel.isAvailable ?? true,
        facilities: (hotel.facilities || []).join(", "),
        nearArea: (hotel.nearArea || []).join(", "),
      });
    }
  }, [hotelData]);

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
      alert("Please select only 3 images");
      return;
    }
    setImages(files);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = new FormData();
    Object.keys(formData).forEach((key) => payload.append(key, formData[key]));
    images.forEach((img) => payload.append("images", img));
    updateHotel.mutate(payload);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <h2 className="text-xl font-bold mb-4">Edit Hotel</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="title"
          placeholder="Hotel Title"
          value={formData.title}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          name="hotelLocation"
          placeholder="Location"
          value={formData.hotelLocation}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          className="w-full p-2 border rounded">
          <option value="">Select Category</option>
          {categoryData?.categories.map((cat) => (
            <option key={cat._id} value={cat._id}>
              {cat.name}
            </option>
          ))}
        </select>
        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
        <input
          type="number"
          name="guest"
          value={formData.guest}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
        <input
          type="number"
          name="price"
          value={formData.price}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            name="isAvailable"
            checked={formData.isAvailable}
            onChange={handleChange}
          />
          <label>Available</label>
        </div>
        <input
          type="text"
          name="facilities"
          value={formData.facilities}
          onChange={handleChange}
          placeholder="WiFi, Parking"
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          name="nearArea"
          value={formData.nearArea}
          onChange={handleChange}
          placeholder="Beach, Mall"
          className="w-full p-2 border rounded"
        />
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleImageChange}
        />
        <p className="text-sm text-gray-500">
          Selected {images.length}/3 images
        </p>
        <div className="flex mt-4 gap-4">
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
            disabled={updateHotel.isPending}>
            {updateHotel.isPending ? "Updating..." : "Update Hotel"}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default EditHotelModal;
