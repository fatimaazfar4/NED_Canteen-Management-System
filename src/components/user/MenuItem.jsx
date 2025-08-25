import useCart from "../../hooks/useCart";
import { useNavigate } from "react-router-dom";

export default function MenuItem({ item }) {
  const { addToCart, cart } = useCart();
  const navigate = useNavigate();

  const handleAddToCart = () => {
    addToCart({ ...item, quantity: 1 });
  };

  const handlePlaceOrder = () => {
    // Add item to cart if not already there
    const alreadyInCart = cart.find((i) => i.id === item.id);
    if (!alreadyInCart) addToCart({ ...item, quantity: 1 });

    // Redirect to cart page
    navigate("/cart");
  };

  return (
    <div className="border rounded-xl shadow-md p-4 hover:shadow-lg transition-all duration-300 bg-white">
      <h3 className="text-xl font-semibold mb-2">{item.name}</h3>
      <p className="text-gray-500 mb-2">{item.description}</p>
      <p className="text-green-600 font-bold">Rs {item.price}</p>
      <p className="text-yellow-500">⭐ {item.rating}</p>

      {item.available ? (
        <div className="mt-3 flex gap-2">
  <button onClick={handleAddToCart} className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">
    Add to Cart 🛒
  </button>
  <button onClick={handlePlaceOrder} className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition">
    Place Order 🚀
  </button>
</div>

      ) : (
        <p className="mt-3 text-green-500 font-semibold">Available</p>
      )}
    </div>
  );
}
