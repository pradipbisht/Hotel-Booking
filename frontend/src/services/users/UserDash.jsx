import React from "react";
import { Outlet } from "react-router-dom";
// import AdminSidebar from "./AdminSidebar";
import UserSidebar from "./UserProfile";

const UserLayout = () => {
  return (
    <div className="flex">
      {/* Sidebar stays fixed */}
      <UserSidebar />

      {/* Main content renders user pages */}
      <main className="flex-1 bg-gray-100 p-6 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default UserLayout;
