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

function UserChart({ data }) {
  return (
    <div className="bg-white p-6 mt-8 rounded-lg shadow">
      <h2 className="text-xl font-semibold text-gray-700 mb-4">
        Monthly Activity
      </h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid stroke="#ccc" />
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
export default UserChart;
