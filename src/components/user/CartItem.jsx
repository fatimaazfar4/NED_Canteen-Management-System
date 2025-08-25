// src/components/user/CartItem.jsx

export default function CartItem({ item, onRemove, onUpdateQuantity }) {
  return (
    <div className="flex justify-between items-center p-4 border rounded-lg shadow-sm bg-white mb-3">
      {/* Item Info */}
      <div>
        <h3 className="font-semibold text-lg">{item.name}</h3>
        <p className="text-gray-500">Rs {item.price}</p>
        <p className="text-sm text-gray-400">🏫 {item.canteen}</p> {/* ✅ show canteen */}
      </div>

      {/* Quantity Controls */}
      <div className="flex items-center space-x-3">
        <button
          onClick={() => onUpdateQuantity(item.id, item.canteen, item.quantity - 1)} // ✅ include canteen
          className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
          disabled={item.quantity <= 1}
        >
          -
        </button>
        <span className="font-medium">{item.quantity}</span>
        <button
          onClick={() => onUpdateQuantity(item.id, item.canteen, item.quantity + 1)} // ✅ include canteen
          className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
        >
          +
        </button>
      </div>

      {/* Remove Button */}
      <button
        onClick={() => onRemove(item.id, item.canteen)} // ✅ include canteen
        className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
      >
        Remove ❌
      </button>
    </div>
  );
}
