import React from "react";
import { Link } from "react-router-dom";

const ErrorPage = () => {
  return (
    <div className="flex flex-col items-center justify-center py-10">
      <div className="bg-white rounded-xl p-10 flex flex-col items-center">
        <svg
          className="w-20 h-20 text-red-500 mb-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 48 48">
          <circle cx="24" cy="24" r="22" strokeWidth="4" />
          <line x1="16" y1="16" x2="32" y2="32" strokeWidth="4" />
          <line x1="32" y1="16" x2="16" y2="32" strokeWidth="4" />
        </svg>
        <h1 className="text-4xl font-bold text-red-600 mb-2">Oops!</h1>
        <p className="text-lg text-gray-700 mb-6 text-center">
          Something went wrong. The page you are looking for doesn't exist or an
          unexpected error has occurred.
        </p>
        <Link
          to="/"
          className="px-6 py-2 bg-red-500 text-white rounded-lg shadow hover:bg-red-600 transition">
          Go Home
        </Link>
      </div>
    </div>
  );
};

export default ErrorPage;
