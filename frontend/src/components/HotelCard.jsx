import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Users } from "lucide-react";

const HotelCard = ({ hotel }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">
      <div className="relative">
        <img
          src={hotel.images[0]}
          alt={hotel.title}
          className="w-full h-52 object-cover"
        />
        <div className="absolute top-3 right-3">
          <span
            className={`px-3 py-1 text-xs rounded-full font-medium shadow-sm ${
              hotel.isAvailable
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}>
            {hotel.isAvailable ? "Available" : "Booked"}
          </span>
        </div>
      </div>

      <div className="p-4 space-y-2">
        <h3 className="text-lg font-semibold text-gray-900 truncate">
          {hotel.title}
        </h3>

        <div className="flex items-center gap-1 text-sm text-gray-600">
          <MapPin className="h-4 w-4" />
          <span>{hotel.hotelLocation}</span>
        </div>

        <div className="flex items-center gap-1 text-sm text-gray-600">
          <Users className="h-4 w-4" />
          <span>Up to {hotel.guest} guests</span>
        </div>

        <p className="text-gray-500 text-sm line-clamp-2">
          {hotel.description}
        </p>

        <div className="flex items-center justify-between mt-3">
          <div className="text-lg font-bold text-blue-600">
            ${hotel.price}
            <span className="text-sm text-gray-500 font-normal"> /night</span>
          </div>

          <Link
            to={`/hotel/${hotel._id}`}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 text-sm rounded-lg transition-colors">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HotelCard;
