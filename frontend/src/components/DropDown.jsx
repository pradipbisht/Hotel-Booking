import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { LogOut, User, Shield, LogIn, UserPlus, X } from "lucide-react";
import { FaUserSecret } from "react-icons/fa";

function DropDown() {
  const { auth, logout, isAdmin } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleLogout = () => {
    logout();
    setIsOpen(false);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <div className="relative inline-block text-left ml-4">
      <div>
        <button
          onClick={toggleDropdown}
          className="inline-flex justify-center items-center px-4 py-2 border border-black text-black bg-white text-sm font-medium rounded-md hover:bg-gray-100 focus:outline-none">
          <FaUserSecret className="h-5 w-5 mr-2" />
        </button>
      </div>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-10">
          <div className="py-1 text-black relative">
            <button
              onClick={handleClose}
              className="absolute top-2 right-2 text-gray-500 hover:text-black"
              title="Close">
              <X className="h-4 w-4" />
            </button>
            <div className="px-4 py-2 border-b border-gray-200">
              <h3 className="text-lg uppercase text-center font-semibold">
                {auth ? auth.username : "Account"}
              </h3>
            </div>

            <div className="mt-6 px-4">
              {auth ? (
                <>
                  {isAdmin() && (
                    <Link
                      to="/admin/dashboard"
                      className="flex items-center gap-2 px-2 py-2 hover:bg-gray-100 rounded"
                      onClick={handleClose}>
                      <Shield className="h-4 w-4" />
                      Admin Dashboard
                    </Link>
                  )}
                  <Link
                    to="/user/userDashboard"
                    className="flex items-center gap-2 px-2 py-2 hover:bg-gray-100 rounded"
                    onClick={handleClose}>
                    <User className="h-4 w-4" />
                    User Profile
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 w-full text-left px-2 py-2 hover:bg-gray-100 rounded">
                    <LogOut className="h-4 w-4" />
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="flex items-center gap-2 px-2 py-2 hover:bg-gray-100 rounded"
                    onClick={handleClose}>
                    <LogIn className="h-4 w-4" />
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="flex items-center gap-2 px-2 py-2 hover:bg-gray-100 rounded"
                    onClick={handleClose}>
                    <UserPlus className="h-4 w-4" />
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default DropDown;
