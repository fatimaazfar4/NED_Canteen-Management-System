import { formatCurrency } from "../../utils/formatCurrency";

export default function MenuItemsTable({ menuItems, onEdit, onDelete, onToggleAvailability }) {
  if (menuItems.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6 text-center">
        <p className="text-gray-600 text-lg">No menu items found.</p>
        <p className="text-gray-500">Click "Add New Item" to get started.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-2xl font-bold mb-6 text-gray-800">Menu Items ({menuItems.length})</h3>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left py-4 px-6 font-semibold text-gray-700">Item</th>
              <th className="text-left py-4 px-6 font-semibold text-gray-700">Category</th>
              <th className="text-left py-4 px-6 font-semibold text-gray-700">Price</th>
              <th className="text-left py-4 px-6 font-semibold text-gray-700">Status</th>
              <th className="text-right py-4 px-6 font-semibold text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {menuItems.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                <td className="py-4 px-6">
                  <div>
                    <p className="font-medium text-gray-800">{item.name}</p>
                    {item.description && (
                      <p className="text-sm text-gray-600 mt-1 line-clamp-1">{item.description}</p>
                    )}
                  </div>
                </td>
                <td className="py-4 px-6">
                  <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                    {item.category || "Uncategorized"}
                  </span>
                </td>
                <td className="py-4 px-6 font-semibold text-gray-800">
                  {formatCurrency(item.price)}
                </td>
                <td className="py-4 px-6">
                  <span
                    className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      item.available
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {item.available ? "Available" : "Unavailable"}
                  </span>
                </td>
                <td className="py-4 px-6 text-right">
                  <div className="flex justify-end space-x-2">
                    <button
                      onClick={() => onToggleAvailability(item.id)}
                      className={`p-2 rounded-lg transition-colors ${
                        item.available
                          ? "bg-yellow-100 text-yellow-600 hover:bg-yellow-200"
                          : "bg-green-100 text-green-600 hover:bg-green-200"
                      }`}
                      title={item.available ? "Mark Unavailable" : "Mark Available"}
                    >
                      {item.available ? "⏸️" : "▶️"}
                    </button>
                    <button
                      onClick={() => onEdit(item)}
                      className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
                      title="Edit"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => onDelete(item.id)}
                      className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                      title="Delete"
                    >
                      🗑️
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}