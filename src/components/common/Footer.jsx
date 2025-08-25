export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-10">
      <div className="container mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <h2 className="text-xl font-bold text-white">🍕 NEDCanteen</h2>
          <p className="mt-2 text-sm">Feeding your coding hunger since 2025 🍔☕</p>
        </div>
        <div>
          <h3 className="font-semibold text-white mb-2">Quick Links</h3>
          <ul className="space-y-1 text-sm">
            <li><a href="/">Home</a></li>
            <li><a href="/orders">Orders</a></li>
            <li><a href="/canteen/1">Menu</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-white mb-2">Contact</h3>
          <p>Email: Ned@nedcanteen.com</p>
          <p>Phone: +92 300 1234567</p>
          <p className="text-sm mt-2 italic">Made with ❤️ & extra fries 🍟</p>
        </div>
      </div>
      <div className="bg-gray-800 text-center text-xs py-2">
        © 2025 NEDCanteen. All rights reserved.
      </div>
    </footer>
  );
}
