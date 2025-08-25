import { NavLink, useParams, useNavigate } from "react-router-dom";
import { canteens } from "../../data/mockData";
import { useAuth } from "../../context/AuthContext";

export default function AdminSidebar() {
  const { canteenId } = useParams();

  // Find the current canteen
  const currentCanteen = canteens.find(c => c.id === parseInt(canteenId));

  const { logout } = useAuth();
  const navigate = useNavigate();

  return (
    <aside className="w-64 bg-gray-800 text-white min-h-screen p-6">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-xl font-bold mb-2">Admin Panel</h2>
        {currentCanteen && (
          <p className="text-sm text-gray-300">Managing: {currentCanteen.name}</p>
        )}
      </div>
      
      {/* Main Navigation */}
      <nav className="space-y-2 mb-8">
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
          Main Navigation
        </h3>
        
        <NavLink
          to={`/admin/${canteenId}`}
          end
          className={({ isActive }) => 
            `block px-3 py-2 rounded transition-colors ${
              isActive 
                ? "bg-orange-600 text-white" 
                : "hover:bg-gray-700 text-gray-300"
            }`
          }
        >
          📊 Dashboard
        </NavLink>
        
        <NavLink
          to={`/admin/${canteenId}/manage`}
          className={({ isActive }) => 
            `block px-3 py-2 rounded transition-colors ${
              isActive 
                ? "bg-orange-600 text-white" 
                : "hover:bg-gray-700 text-gray-300"
            }`
          }
        >
          🍽️ Manage Menu
        </NavLink>
        
        <NavLink
          to={`/admin/${canteenId}/orders`}   // ✅ now links to your Orders.jsx
          className={({ isActive }) => 
            `block px-3 py-2 rounded transition-colors ${
              isActive 
                ? "bg-orange-600 text-white" 
                : "hover:bg-gray-700 text-gray-300"
            }`
          }
        >
          📦 Orders
        </NavLink>
        
        <NavLink
          to={`/admin/${canteenId}/reports`}  // ✅ this will later connect to Reports.jsx
          className={({ isActive }) => 
            `block px-3 py-2 rounded transition-colors ${
              isActive 
                ? "bg-orange-600 text-white" 
                : "hover:bg-gray-700 text-gray-300"
            }`
          }
        >
          📈 Reports
        </NavLink>
      </nav>

      {/* Canteen Switch */}
      <div className="mb-8">
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
          Switch Canteen
        </h3>
        <div className="space-y-1">
          {canteens.map(canteen => (
            <NavLink
              key={canteen.id}
              to={`/admin/${canteen.id}/manage`}
              className={({ isActive }) => 
                `block px-3 py-2 rounded text-sm transition-colors ${
                  isActive 
                    ? "bg-blue-600 text-white" 
                    : "hover:bg-gray-700 text-gray-300"
                }`
              }
            >
              {canteen.name}
            </NavLink>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-gray-700 pt-4">
        <button
          onClick={() => { logout(); navigate("/"); }}
          className="w-full text-left px-3 py-2 rounded hover:bg-red-700 text-red-300 transition-colors mt-2"
        >
          🚪 Logout
        </button>
      </div>
    </aside>
  );
}
