import React from "react";
import { Link } from "react-router-dom";
import DropDown from "./DropDown";
import { Home, Info, Phone, Hotel } from "lucide-react";

function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-200 top-0 sticky z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <Link
              to="/"
              className="flex items-center space-x-2 text-xl font-bold text-black hover:text-gray-700">
              <Hotel className="h-6 w-6 text-blue-600" />
              <span>UrbanStay</span>
            </Link>
          </div>
          <div className="flex items-center space-x-6">
            <Link
              to="/"
              className="flex items-center gap-1 text-black hover:text-gray-700">
              <Home className="h-4 w-4" />
              Home
            </Link>
            <Link
              to="#"
              className="flex items-center gap-1 text-black hover:text-gray-700">
              <Info className="h-4 w-4" />
              About
            </Link>
            <Link
              to="#"
              className="flex items-center gap-1 text-black hover:text-gray-700">
              <Phone className="h-4 w-4" />
              Contact
            </Link>
            <DropDown />
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
