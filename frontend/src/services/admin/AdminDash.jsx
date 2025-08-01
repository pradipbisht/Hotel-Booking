import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { postApi } from "../../api/postApi";
import EditHotelModal from "../posts/EditPost";
import DeleteModal from "../settings/DeleteModal";
import AllBookings from "../bookings/CreateBooking";
// import AllBookings from "../bookings/AllBookings"; // ✅ rename if needed

const AdminDashboard = () => {
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedHotelId, setSelectedHotelId] = useState(null);

  const { data: hotelData, isLoading } = useQuery({
    queryKey: ["allHotels"],
    queryFn: postApi.getAllHotels,
  });

  const hotels = hotelData?.posts || [];

  return (
    <div className="min-h-screen bg-gray-100 py-6 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between mb-6 gap-4">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
            Admin Dashboard
          </h1>
          <Link
            to="/"
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded transition">
            Home
          </Link>
        </div>

        {/* Hotel Table */}
        <div className="overflow-x-auto bg-white rounded-lg shadow mb-10">
          {isLoading ? (
            <p className="text-center p-6 text-gray-500">Loading hotels...</p>
          ) : (
            <table className="w-full table-auto min-w-[600px]">
              <thead className="bg-gray-100 text-sm font-semibold text-gray-700">
                <tr>
                  <th className="p-3 text-left">Title</th>
                  <th className="p-3 text-left">Location</th>
                  <th className="p-3 text-left">Guests</th>
                  <th className="p-3 text-left">Price</th>
                  <th className="p-3 text-left">Actions</th>
                </tr>
              </thead>
              <tbody className="text-sm text-gray-700">
                {hotels.map((hotel) => (
                  <tr key={hotel._id} className="border-b hover:bg-gray-50">
                    <td className="p-3">{hotel.title}</td>
                    <td className="p-3">{hotel.hotelLocation}</td>
                    <td className="p-3">{hotel.guest}</td>
                    <td className="p-3">${hotel.price}</td>
                    <td className="p-3 space-x-2">
                      <button
                        onClick={() => {
                          setSelectedHotelId(hotel._id);
                          setShowEditModal(true);
                        }}
                        className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded">
                        Edit
                      </button>
                      <button
                        onClick={() => {
                          setSelectedHotelId(hotel._id);
                          setShowDeleteModal(true);
                        }}
                        className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Edit Modal */}
        {showEditModal && (
          <EditHotelModal
            isOpen={showEditModal}
            onClose={() => setShowEditModal(false)}
            hotelId={selectedHotelId}
          />
        )}

        {/* Delete Modal */}
        {showDeleteModal && (
          <DeleteModal
            id={selectedHotelId}
            onClose={() => setShowDeleteModal(false)}
          />
        )}

        {/* Booking Section */}
        <div className="mt-12">
          <h2 className="text-xl font-bold mb-4 text-gray-800">All Bookings</h2>
          <AllBookings />
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
