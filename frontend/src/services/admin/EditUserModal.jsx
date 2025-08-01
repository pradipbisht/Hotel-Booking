import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { authApi } from "../../api/authApi";

function EditUserModal({ user, onClose, refetch }) {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    role: "user",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData({
        username: user.username,
        email: user.email,
        role: user.role || "user",
      });
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await authApi.updateUser(user._id, formData);
      toast.success("User updated successfully");
      onClose(); // Close modal
      refetch(); // Refresh user list
    } catch (error) {
      toast.error(error?.response?.data?.message || "Update failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 backdrop-blur-sm bg-opacity-30 flex items-center justify-center z-50">
      <div className="relative bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-500 hover:text-black text-xl">
          &times;
        </button>

        <h2 className="text-lg font-semibold mb-4 text-center">Edit User</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="username" className="block text-sm font-medium">
              Username
            </label>
            <input
              id="username" // ✅ added
              type="text"
              name="username"
              autoComplete="off"
              value={formData.username}
              onChange={handleChange}
              required
              className="w-full mt-1 px-3 py-2 border rounded"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium">
              Email
            </label>
            <input
              id="email" // ✅ added
              type="email"
              name="email"
              autoComplete="off"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full mt-1 px-3 py-2 border rounded"
            />
          </div>

          <div>
            <label htmlFor="role" className="block text-sm font-medium">
              Role
            </label>
            <select
              id="role" // ✅ added
              name="role"
              value={formData.role}
              onChange={handleChange}
              autoComplete="off"
              className="w-full mt-1 px-3 py-2 border rounded">
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditUserModal;
