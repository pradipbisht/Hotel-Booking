import React from "react";
import { useQuery } from "@tanstack/react-query";
import { postApi } from "../api/postApi";

function HeroPage() {
  // Fetch all hotel posts using React Query
  const { data, isLoading, error } = useQuery({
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
  const posts = data?.posts || [];

  // Get the latest post images:
  // 1. Sort posts by createdAt (latest first)
  // 2. Map to get the first image of each post
  // 3. Filter out any undefined/null images
  // 4. Take only the first image (can change to 4 for latest 4 images)
  const latestImages = posts
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)) // Sort latest first
    .map((post) => post.images?.[0]) // Get first image of each post
    .filter(Boolean) // Remove any undefined/null
    .slice(0, 1); // Take only the first image

  // Render the hero section with the latest image as background
  return (
    <div className=" bg-base-100 overflow-hidden">
      {latestImages.map((imgUrl, index) => (
        <div
          key={index}
          className="hero h-[85vh] bg-cover bg-center"
          style={{
            backgroundImage: `url(${imgUrl})`,
          }}>
          <div className="hero-overlay"></div>
          <div className="hero-content text-neutral-content text-center">
            <div className="max-w-md">
              <h1 className="mb-5 text-5xl font-bold">
                Luxury Awaits in Every Stay
              </h1>
              <p className="mb-5">
                Indulge in the finest comforts, steps away from sun, sea, and
                serenity.
              </p>

              <button className="btn btn-primary">Get Started</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default HeroPage;
