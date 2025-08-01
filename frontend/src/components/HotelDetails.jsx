import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { useQuery, useMutation } from "@tanstack/react-query";
import { postApi } from "../api/postApi";
import bookingApi from "../api/bookingApi";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";
import {
  Wifi,
  Waves,
  Bath,
  UtensilsCrossed,
  Clock,
  BusFront,
  MapPin,
  Users,
  Star,
  ImageOff,
} from "lucide-react";

const facilityIcons = {
  wifi: Wifi,
  pool: Waves,
  spa: Bath,
  dining: UtensilsCrossed,
  "24/7 front desk": Clock,
  "airport shuttle": BusFront,
};

function HotelDetails() {
  const { id } = useParams();
  const { auth } = useAuth();

  // Fetch hotel details by ID
  const {
    data: hotelData,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["hotelDetails", id],
    queryFn: () => postApi.getSingleHotel(id),
  });

  const hotel = hotelData?.post;

  // Booking form state
  const [checkInDate, setCheckInDate] = useState("");
  const [checkOutDate, setCheckOutDate] = useState("");
  const [guestCount, setGuestCount] = useState(1);

  // Booking mutation
  const bookingMutation = useMutation({
    mutationFn: (bookingData) => bookingApi.createBooking(bookingData),
    onSuccess: () => {
      toast.success("Booking successful!");
      setCheckInDate("");
      setCheckOutDate("");
      setGuestCount(1);
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || "Booking failed.");
    },
  });

  // Loading and error states
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-black border-t-transparent"></div>
      </div>
    );
  }

  if (error || !hotel) {
    return (
      <div className="min-h-screen flex items-center justify-center text-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Hotel Not Found
          </h2>
          <p className="text-gray-600">
            Please check again later or try refreshing.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 text-black">
      {/* Images */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
        <div className="lg:col-span-2">
          {hotel.images?.[0] ? (
            <img
              src={hotel.images[0]}
              alt={hotel.title}
              className="w-full h-96 object-cover rounded-xl"
            />
          ) : (
            <div className="flex items-center justify-center h-96 bg-gray-200 rounded-xl">
              <ImageOff className="w-12 h-12 text-gray-600" />
            </div>
          )}
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
          {hotel.images?.slice(1).map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt={`Image ${idx + 2}`}
              className="w-full h-44 object-cover rounded-xl"
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Hotel Info */}
        <div className="lg:col-span-2 space-y-6">
          <div>
            <h1 className="text-4xl font-bold">{hotel.title}</h1>
            <div className="flex items-center mt-2 text-gray-700">
              <MapPin className="w-5 h-5 mr-1" />
              {hotel.hotelLocation}
            </div>
            <div className="flex items-center space-x-4 mt-3">
              <div className="flex items-center">
                <Users className="w-5 h-5 mr-1" />
                <span>Up to {hotel.guest} guests</span>
              </div>
              <span
                className={`px-3 py-1 text-sm rounded-full font-medium ${
                  hotel.isAvailable
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}>
                {hotel.isAvailable ? "Available" : "Booked"}
              </span>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-2">About</h2>
            <p className="text-gray-700">{hotel.description}</p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-2">Facilities</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {hotel.facilities.map((facility, idx) => {
                const Icon = facilityIcons[facility.toLowerCase()] || Star;
                return (
                  <div key={idx} className="flex items-center space-x-2">
                    <Icon className="w-5 h-5 text-black" />
                    <span className="capitalize">{facility}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-2">Nearby Attractions</h2>
            <ul className="space-y-2">
              {hotel.nearArea.map((area, index) => (
                <li key={index} className="flex items-center">
                  <MapPin className="w-4 h-4 mr-2" />
                  {area}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Booking Card */}
        <div className="bg-white border border-gray-300 rounded-xl p-6 shadow-md sticky top-6">
          <h3 className="text-2xl font-bold mb-4 text-black">
            ${hotel.price}
            <span className="text-sm text-gray-500"> / night</span>
          </h3>
          <div className="space-y-3 mb-4">
            <input
              type="date"
              min={new Date().toISOString().split("T")[0]}
              value={checkInDate}
              onChange={(e) => setCheckInDate(e.target.value)}
              className="w-full px-3 py-2 border rounded-md"
            />
            <input
              type="date"
              min={checkInDate || new Date().toISOString().split("T")[0]}
              value={checkOutDate}
              onChange={(e) => setCheckOutDate(e.target.value)}
              className="w-full px-3 py-2 border rounded-md"
            />
            <select
              value={guestCount}
              onChange={(e) => setGuestCount(parseInt(e.target.value))}
              className="w-full px-3 py-2 border rounded-md">
              {Array.from({ length: hotel.guest }, (_, i) => (
                <option key={i} value={i + 1}>
                  {i + 1} guest{i > 0 ? "s" : ""}
                </option>
              ))}
            </select>
          </div>
          <button
            disabled={!hotel.isAvailable || bookingMutation.isLoading}
            onClick={() => {
              if (!auth?._id) {
                toast.error("You must be logged in to book.");
                return;
              }

              if (!checkInDate || !checkOutDate) {
                toast.error("Please select check-in and check-out dates.");
                return;
              }

              if (new Date(checkInDate) >= new Date(checkOutDate)) {
                toast.error("Check-out must be after check-in.");
                return;
              }

              bookingMutation.mutate({
                userId: auth._id,
                roomId: hotel._id,
                checkInDate,
                checkOutDate,
                guests: guestCount,
              });
            }}
            className={`w-full py-3 rounded-md text-white transition ${
              hotel.isAvailable
                ? "bg-black hover:bg-gray-800"
                : "bg-gray-300 cursor-not-allowed"
            }`}>
            {bookingMutation.isLoading ? "Booking..." : "Book Now"}
          </button>

          <p className="text-sm text-center text-gray-500 mt-4">
            You won’t be charged yet
          </p>
        </div>
      </div>
    </div>
  );
}

export default HotelDetails;
