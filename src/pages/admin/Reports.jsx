// src/pages/admin/Reports.jsx
import { useParams } from "react-router-dom";
import AdminSidebar from "../../components/admin/AdminSidebar";
import Footer from "../../components/common/Footer"; // ✅ import footer
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from "recharts";

export default function Reports() {
  const { canteenId } = useParams();

  // 🔹 Generate random demo data
  const dailyData = Array.from({ length: 7 }, (_, i) => ({
    day: `Day ${i + 1}`,
    sales: Math.floor(Math.random() * 5000) + 1000,
    orders: Math.floor(Math.random() * 100) + 20,
  }));

  const revenueByCategory = [
    { name: "Burgers", value: Math.floor(Math.random() * 5000) + 2000 },
    { name: "Snacks", value: Math.floor(Math.random() * 3000) + 1000 },
    { name: "Drinks", value: Math.floor(Math.random() * 2000) + 500 },
    { name: "Desserts", value: Math.floor(Math.random() * 2500) + 800 },
  ];

  const COLORS = ["#f97316", "#3b82f6", "#10b981", "#ef4444"];

  // 🔹 Summary stats
  const totalSales = dailyData.reduce((sum, d) => sum + d.sales, 0);
  const avgSales = Math.round(totalSales / dailyData.length);
  const bestDay = dailyData.reduce((max, d) =>
    d.sales > max.sales ? d : max
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-gray-100 to-blue-100 flex flex-col">
      <div className="flex flex-1">
        <AdminSidebar />

        <div className="flex-1 p-8 space-y-8">
          {/* Page Header */}
          <div className="bg-white shadow rounded-xl p-6">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">📊 Reports & Analytics</h1>
            <p className="text-gray-600">
              Overview of canteen sales, revenue, and orders.
            </p>
          </div>

          {/* 🔹 Summary Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="text-lg font-semibold text-gray-700">Total Sales</h3>
              <p className="text-2xl font-bold text-orange-500">Rs {totalSales}</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="text-lg font-semibold text-gray-700">Average Per Day</h3>
              <p className="text-2xl font-bold text-green-600">Rs {avgSales}</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="text-lg font-semibold text-gray-700">Best Day</h3>
              <p className="text-xl font-bold text-blue-600">
                {bestDay.day} – Rs {bestDay.sales}
              </p>
            </div>
          </div>

          {/* 🔹 Daily Sales Line Chart */}
          <div className="bg-white shadow rounded-xl p-6 h-[400px]">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">📈 Daily Sales Trend</h2>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={dailyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="sales"
                  stroke="#f97316"
                  strokeWidth={3}
                  dot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* 🔹 Orders Bar Chart */}
          <div className="bg-white shadow rounded-xl p-6 h-[400px]">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">📦 Orders per Day</h2>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dailyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="orders" fill="#3b82f6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* 🔹 Revenue by Category Pie Chart */}
          <div className="bg-white shadow rounded-xl p-6 h-[400px]">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">💰 Revenue by Category</h2>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={revenueByCategory}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={120}
                  label
                >
                  {revenueByCategory.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <Footer /> {/* ✅ footer included */}
    </div>
  );
}
