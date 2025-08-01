import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { authApi } from "../../api/authApi";
import { toast } from "react-toastify";
import EditUserModal from "./EditUserModal";

function AllUser() {
  // State to store the user being edited
  const [editingUser, setEditingUser] = useState(null);

  // State to manage delete process
  const [isDeleting, setIsDeleting] = useState(false);

  // Modal visibility and which user is selected for delete
  const [showModal, setShowModal] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);

  // React Query: Fetch all users from API
  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["allUsers"],
    queryFn: authApi.getAllUsers,
    onSuccess: () => toast.success("Users fetched successfully"),
    onError: (error) =>
      toast.error(error?.response?.data?.message || "Failed to fetch users"),
  });

  // When user clicks "Delete", store user ID and show confirmation modal
  const handleDelete = (id) => {
    setUserToDelete(id);
    setShowModal(true);
  };

  // Confirm and proceed with deletion
  const confirmDelete = async () => {
    setIsDeleting(true);
    toast.info("Deleting user...");

    try {
      // Optional: simulate delay for UX
      await new Promise((res) => setTimeout(res, 1000));

      // Call delete API
      await authApi.deleteUser(userToDelete);

      // Show success and refetch user list
      toast.success("User deleted successfully");
      refetch();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to delete user");
    } finally {
      // Reset modal and state
      setIsDeleting(false);
      setShowModal(false);
      setUserToDelete(null);
    }
  };

  // Handle Edit button (preview only for now)
  const handleEdit = async (user) => {
    setEditingUser(user);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Page heading */}
      <h2 className="text-2xl font-bold mb-6 text-center">All Users</h2>

      {/* Show loading spinner */}
      {isLoading ? (
        <div className="text-center">
          <span className="loading loading-spinner loading-lg"></span>
        </div>
      ) : isError ? (
        // Show error message if request failed
        <p className="text-center text-red-500">
          Error fetching users: {error.message}
        </p>
      ) : (
        // Table view
        <div className="overflow-x-auto bg-white rounded-xl shadow-md">
          <table className="min-w-full divide-y divide-gray-200 text-sm">
            <thead className="bg-gray-50 text-gray-700 uppercase text-xs">
              <tr className="bg-accent text-lg">
                <th className="px-6 py-3 text-left">Name</th>
                <th className="px-6 py-3 text-left">Email</th>
                <th className="px-6 py-3 text-left">Role</th>
                <th className="px-6 py-3 text-left">Created At</th>
                <th className="px-6 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {/* Loop through user list */}
              {data?.users?.map((user) => (
                <tr key={user._id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4">{user.username}</td>
                  <td className="px-6 py-4">{user.email}</td>
                  <td className="px-6 py-4 capitalize">
                    {user.role || "User"}
                  </td>
                  <td className="px-6 py-4">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 space-x-2">
                    {/* Edit button */}
                    <button
                      onClick={() => handleEdit(user)}
                      className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700">
                      Edit
                    </button>

                    {/* Delete button */}
                    <button
                      onClick={() => handleDelete(user._id)}
                      disabled={isDeleting && userToDelete === user._id}
                      className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 disabled:opacity-50">
                      {isDeleting && userToDelete === user._id
                        ? "Deleting..."
                        : "Delete"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Edit Info - Optional Preview */}
      {/* Edit Info - Optional Preview */}
      {editingUser && (
        <EditUserModal
          user={editingUser}
          onClose={() => setEditingUser(null)}
          refetch={refetch}
        />
      )}

      {/* Delete Confirmation Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-sm">
            <h3 className="text-lg font-semibold mb-4 text-center">
              Confirm Delete
            </h3>
            <p className="mb-6 text-sm text-gray-600 text-center">
              Are you sure you want to delete this user?
            </p>
            <div className="flex justify-center space-x-4">
              {/* Cancel button */}
              <button
                className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
                onClick={() => {
                  setShowModal(false);
                  setUserToDelete(null);
                }}
                disabled={isDeleting}>
                Cancel
              </button>

              {/* Confirm delete */}
              <button
                className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
                onClick={confirmDelete}
                disabled={isDeleting}>
                {isDeleting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AllUser;
