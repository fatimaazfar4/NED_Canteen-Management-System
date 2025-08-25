import { Link } from "react-router-dom";

export default function CanteenCard({ canteen }) {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden transform hover:scale-[1.03] transition-all duration-300 hover:shadow-xl">
      {/* Canteen Image */}
      <div className="relative w-full h-40 overflow-hidden">
        <img
          src={canteen.image}
          alt={canteen.name}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
        />
        <span className="absolute top-3 left-3 bg-green-500 text-white text-xs px-3 py-1 rounded-full shadow">
          {canteen.category}
        </span>
      </div>

      {/* Canteen Content */}
      <div className="p-4 space-y-2">
        <h3 className="text-lg font-bold text-gray-800">{canteen.name}</h3>
        <p className="text-sm text-gray-500 line-clamp-2">{canteen.description}</p>

        {/* Rating + Orders */}
        <div className="flex items-center justify-between text-sm text-gray-600 mt-2">
          <span>⭐ {canteen.rating} / 5</span>
          <span>🍽 {canteen.orders}+ orders</span>
        </div>

        {/* Explore Menu Button using slug */}
        <Link
          to={`/canteen/${canteen.slug}`}
          className="block text-center bg-gradient-to-r from-orange-400 to-orange-600 text-white py-2 mt-3 rounded-lg shadow hover:shadow-lg hover:opacity-90 transition"
        >
          Explore Menu 🍔
        </Link>
      </div>
    </div>
  );
}
