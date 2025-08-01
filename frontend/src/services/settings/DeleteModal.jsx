import { useMutation, useQueryClient } from "@tanstack/react-query";
import React from "react";
import { postApi } from "../../api/postApi";
import { toast } from "react-toastify";

function DeleteModal({ id, onClose }) {
  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: () => postApi.deletePost(id),
    onSuccess: () => {
      toast.success("Hotel deleted successfully");
      queryClient.invalidateQueries(["allHotels"]); // Refresh hotel list
      onClose(); // Close modal
    },
    onError: () => {
      toast.error("Failed to delete hotel");
    },
  });

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white p-6 rounded shadow-md text-center space-y-4">
        <h2 className="text-xl font-bold text-gray-800">
          Are you sure you want to delete this hotel?
        </h2>
        <div className="flex justify-center space-x-4">
          <button
            className="bg-gray-300 text-black px-4 py-2 rounded"
            onClick={onClose}
            disabled={deleteMutation.isPending}>
            Cancel
          </button>
          <button
            className="bg-red-600 text-white px-4 py-2 rounded"
            onClick={() => deleteMutation.mutate()}
            disabled={deleteMutation.isPending}>
            {deleteMutation.isPending ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteModal;
