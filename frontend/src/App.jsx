import React from "react";
import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Home from "./pages/Home";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ErrorPage from "./components/ErrorPage";
import AdminDash from "./services/admin/AdminDash";
import AdminSidebar from "./services/admin/AdminSidebar";
import ProtectedRoutes from "./components/ProtectedRoutes"; // ✅ make sure this is imported
import UserDash from "./services/users/UserDash";
import AllUser from "./services/admin/AllUser";
import AdminReport from "./services/admin/AdminReport";
import AdminLayout from "./services/admin/AdminLayout";
import CreatePost from "./services/posts/CreatePost";
import HotelDetails from "./components/HotelDetails";
import AdminSetting from "./services/settings/AdminSetting";

function App() {
  return (
    <div className="bg-white min-h-screen">
      <Navbar />

      {/* ✅ Wrap all <Route> inside <Routes> */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<SignUp />} />
        <Route path="/hotel/:id" element={<HotelDetails />} />

        {/* ✅ Protected Admin Route */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoutes requireAdmin={true}>
              <AdminLayout />
            </ProtectedRoutes>
          }>
          <Route index element={<AdminDash />} />
          <Route path="users" element={<AllUser />} />
          <Route path="reports" element={<AdminReport />} />
          <Route path="create-post" element={<CreatePost />} />
          <Route path="settings" element={<AdminSetting />} />
        </Route>

        {/* ✅ Protected User Route */}
        <Route
          path="/user/userDashboard"
          element={
            <ProtectedRoutes>
              <UserDash />
            </ProtectedRoutes>
          }
        />

        {/* 404 */}
        <Route path="*" element={<ErrorPage />} />
      </Routes>

      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
    </div>
  );
}

export default App;
