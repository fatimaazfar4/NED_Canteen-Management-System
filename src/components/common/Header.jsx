// src/components/user/UserNavbar.jsx
import { NavLink, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useState } from "react";
import { canteens } from "../../data/mockData";

const linkBase =
  "px-3 py-2 rounded-md transition hover:bg-indigo-600 hover:text-white";
const linkActive = "bg-indigo-700 text-white";

export default function UserNavbar() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const [showCanteens, setShowCanteens] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/auth", { replace: true });
  };

  return (
    <header className="bg-gradient-to-r from-indigo-700 to-indigo-800 text-indigo-50 sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <h2 className="text-lg font-bold">Hi, {user?.username}</h2>

        <nav className="flex items-center space-x-4">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `${linkBase} ${isActive ? linkActive : ""}`}
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) => `${linkBase} ${isActive ? linkActive : ""}`}
          >
            About Us
          </NavLink>
          <NavLink
            to="/cart"
            className={({ isActive }) => `${linkBase} ${isActive ? linkActive : ""}`}
          >
            Order
          </NavLink>
          <NavLink
            to="/orders"
            className={({ isActive }) => `${linkBase} ${isActive ? linkActive : ""}`}
          >
            Order History
          </NavLink>
          <NavLink
            to="/profile"
            className={({ isActive }) => `${linkBase} ${isActive ? linkActive : ""}`}
          >
            Profile
          </NavLink>

          {/* Dropdown for canteens */}
          <div className="relative">
            <button
              className="px-3 py-2 rounded-md hover:bg-indigo-600"
              onClick={() => setShowCanteens(!showCanteens)}
            >
              Canteen
            </button>
            {showCanteens && (
              <ul className="absolute bg-white text-gray-800 mt-2 rounded-lg shadow-md right-0 w-40">
                {canteens.map((canteen) => (
                  <li key={canteen.id}>
                    <Link
                      to={`/canteen/${canteen.slug}`}
                      className="block px-4 py-2 hover:bg-gray-100"
                    >
                      {canteen.name.split(" ")[0]}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <button
            onClick={handleLogout}
            className="ml-4 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md"
          >
            Logout
          </button>
        </nav>
      </div>
    </header>
  );
}
