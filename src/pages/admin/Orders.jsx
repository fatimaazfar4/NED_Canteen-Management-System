// src/pages/admin/Orders.jsx
import { useParams } from "react-router-dom";
import AdminSidebar from "../../components/admin/AdminSidebar";
import { useOrders } from "../../context/OrderContext"; 
import Footer from "../../components/common/Footer"; // ✅ import footer

export default function Orders() {
  const { canteenId } = useParams();
  const { orders } = useOrders();

  const filteredOrders = orders.filter(o => o.canteenId === parseInt(canteenId));

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-gray-100 to-blue-100 flex flex-col">
      <div className="flex flex-1">
        <AdminSidebar />

        <div className="flex-1 p-8">
          <h1 className="text-2xl font-bold mb-4">📦 Order History</h1>

          {filteredOrders.length > 0 ? (
            <ul className="space-y-2">
              {filteredOrders.map((order, index) => (
                <li key={order.id || index} className="bg-white shadow rounded p-3">
                  <p><strong>Order #{index + 1}</strong></p>
                  <p>Items: {order.items.map(i => `${i.name} × ${i.qty}`).join(", ")}</p>
                  <p>Total: Rs {order.total}</p>
                  <p>Date: {order.date}</p>
                  <p>Status: {order.status}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500">No orders yet.</p>
          )}
        </div>
      </div>
      <Footer /> {/* ✅ footer added */}
    </div>
  );
}
