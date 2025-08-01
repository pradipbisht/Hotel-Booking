import React from "react";
import bookingApi from "../../api/bookingApi";
import { useQuery } from "@tanstack/react-query";

function AllBookings() {
  const {
    data: bookingData = [], // default to empty array to avoid undefined
    isLoading,
    error,
  } = useQuery({
    queryKey: ["allBookings"],
    queryFn: bookingApi.getAllBookings,
  });

  const bookings = bookingData?.bookings || []; // ensure bookings is an array

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">All Bookings</h2>

      {isLoading && <p>Loading...</p>}
      {error && <p>Error fetching bookings</p>}

      {bookings.length === 0 && !isLoading && <p>No bookings found</p>}

      {bookings.length > 0 && (
        <table className="w-full border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">#</th>
              <th className="border p-2">User</th>
              <th className="border p-2">Hotel</th>
              <th className="border p-2">Check-In</th>
              <th className="border p-2">Check-Out</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking, index) => (
              <tr key={booking._id} className="text-center">
                <td className="border p-2">{index + 1}</td>
                <td className="border p-2">{booking.user?.name || "N/A"}</td>
                <td className="border p-2">{booking.room?.title || "N/A"}</td>
                <td className="border p-2">
                  {new Date(booking.checkInDate).toLocaleDateString()}
                </td>
                <td className="border p-2">
                  {new Date(booking.checkOutDate).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AllBookings;
