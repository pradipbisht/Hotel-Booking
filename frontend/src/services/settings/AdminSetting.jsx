import { useQuery } from "@tanstack/react-query";
import React, { useState } from "react";
import { authApi } from "../../api/authApi";
import { postApi } from "../../api/postApi";
import { categoryApi } from "../../api/categoryApi";
import { Users, Hotel, LayoutGrid, PlusCircle } from "lucide-react";
import CreateCategory from "./CreateCategory";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import UserChart from "./ChartData";
import bookingApi from "../../api/bookingApi";

const chartData = [
  { month: "Jan", users: 10, posts: 5 },
  { month: "Feb", users: 20, posts: 8 },
  { month: "Mar", users: 35, posts: 15 },
  { month: "Apr", users: 50, posts: 25 },
  { month: "May", users: 70, posts: 35 },
];

function AdminSetting() {
  const [showModal, setShowModal] = useState(false);

  const { data: totalUsers, isLoading: userLoading } = useQuery({
    queryKey: ["totalUsers"],
    queryFn: authApi.getAllUsers,
    select: (data) => data?.users?.length || 0,
  });

  const { data: totalPosts, isLoading: postLoading } = useQuery({
    queryKey: ["totalPosts"],
    queryFn: postApi.getAllHotels,
    select: (data) => data?.posts?.length || 0,
  });

  const { data: totalBookings, isLoading: bookingLoading } = useQuery({
    queryKey: ["totalBookings"],
    queryFn: bookingApi.getAllBookings,
    select: (data) => data?.bookings?.length || 0,
  });

  const { data: totalCategories, isLoading: categoryLoading } = useQuery({
    queryKey: ["totalCategories"],
    queryFn: categoryApi.getAllCategory,
    select: (data) => data?.categories?.length || 0,
  });

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <StatCard
            title="Total Users"
            count={totalUsers}
            icon={<Users className="h-6 w-6 text-blue-600" />}
            loading={userLoading}
          />
          <StatCard
            title="Total Posts"
            count={totalPosts}
            icon={<Hotel className="h-6 w-6 text-green-600" />}
            loading={postLoading}
          />
          <StatCard
            title="Total Bookings"
            count={totalBookings}
            icon={<Hotel className="h-6 w-6 text-green-600" />}
            loading={bookingLoading}
          />
          <div className="flex flex-col gap-3">
            <StatCard
              title="Total Categories"
              count={totalCategories}
              icon={<LayoutGrid className="h-6 w-6 text-purple-600" />}
              loading={categoryLoading}
            />
            <button
              onClick={() => setShowModal(true)}
              className="flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
              <PlusCircle className="mr-2 h-5 w-5" />
              Add Category
            </button>
          </div>
        </div>

        {/* Line Chart Section */}
        <div className="mt-10">
          <UserChart data={chartData} />
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <CreateCategory
          isOpen={showModal}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}

function StatCard({ title, count, icon, loading }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow hover:shadow-md transition duration-300">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-700">{title}</h3>
          <p className="text-2xl font-bold text-gray-900 mt-2">
            {loading ? "Loading..." : count}
          </p>
        </div>
        <div className="p-3 bg-gray-100 rounded-full">{icon}</div>
      </div>
    </div>
  );
}

function Chart({ data }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow hover:shadow-md">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        Monthly Activity
      </h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="users" stroke="#3b82f6" name="Users" />
          <Line type="monotone" dataKey="posts" stroke="#10b981" name="Posts" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default AdminSetting;
