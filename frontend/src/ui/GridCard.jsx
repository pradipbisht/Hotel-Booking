import { useQuery } from "@tanstack/react-query";
import React from "react";
import HotelCard from "../components/HotelCard";
import { postApi } from "../api/postApi";
import { Filter } from "lucide-react";

function GridCard() {
  // Fetch all hotel posts using React Query
  const {
    data: posts,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["allPosts"],
    queryFn: postApi.getAllHotels,
  });

  // Show loading spinner while fetching data
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // Show error message if fetching fails
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Something went wrong
          </h2>
          <p className="text-gray-600">
            Failed to load hotel images. Please try again later.
          </p>
        </div>
      </div>
    );
  }

  // Extract posts array from fetched data
  const postsData = posts?.posts || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hotels Grid Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">
            Available Hotels ({postsData.length})
          </h2>
          {/* Filter button (not functional yet) */}
          <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50">
            <Filter className="h-4 w-4" />
            <span>Filter</span>
          </button>
        </div>
      </div>

      {/* Show message if no hotels found */}
      {postsData.length === 0 ? (
        <div className="text-center py-12">
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No hotels found
          </h3>
          <p className="text-gray-600">Check back later for new listings.</p>
        </div>
      ) : (
        // Render hotel cards in a responsive grid
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {postsData.map((post) => (
            <HotelCard key={post._id} hotel={post} />
          ))}
        </div>
      )}
    </div>
  );
}

export default GridCard;
