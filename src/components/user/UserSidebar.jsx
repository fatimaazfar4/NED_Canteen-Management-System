// src/components/user/UserSidebar.jsx
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useState } from "react";
import { canteens } from "../../data/mockData";

const linkBase =
  "px-4 py-2 rounded-md font-medium transition hover:bg-orange-500 hover:text-white";
const linkActive = "bg-orange-600 text-white";

export default function UserSidebar() {   // ✅ FIXED NAME
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const [showCanteens, setShowCanteens] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/auth", { replace: true });
  };

  return (
    <header className="bg-gradient-to-r from-orange-100 via-gray-100 to-blue-100 sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
        
        {/* Left: Branding */}
        <h1 className="text-xl font-extrabold text-blue-700">
          🍴 NED Canteen
        </h1>

        {/* Middle: Nav Links */}
        <nav className="flex items-center space-x-6">
          <NavLink to="/" end className={({ isActive }) => `${linkBase} ${isActive ? linkActive : ""}`}>Home</NavLink>
          <NavLink to="/cart" className={({ isActive }) => `${linkBase} ${isActive ? linkActive : ""}`}>Order</NavLink>
          <NavLink to="/orders" className={({ isActive }) => `${linkBase} ${isActive ? linkActive : ""}`}>History</NavLink>
          <NavLink to="/profile" className={({ isActive }) => `${linkBase} ${isActive ? linkActive : ""}`}>Profile</NavLink>

          {/* Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowCanteens(!showCanteens)}
              className="px-4 py-2 rounded-md bg-white text-gray-700 hover:bg-blue-200"
            >
              Canteens ⬇
            </button>
            {showCanteens && (
              <ul className="absolute bg-white text-gray-800 mt-2 rounded-lg shadow-md right-0 w-48">
                {canteens.map((canteen) => (
                  <li key={canteen.id}>
                    <NavLink to={`/canteen/${canteen.slug}`} className="block px-4 py-2 hover:bg-gray-100">
                      {canteen.name}
                    </NavLink>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </nav>

        {/* Right: User + Logout */}
        <div className="flex items-center gap-4">
          <span className="text-sm font-semibold text-gray-700">
            Hi, {user?.username || "Guest"}
          </span>
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}
