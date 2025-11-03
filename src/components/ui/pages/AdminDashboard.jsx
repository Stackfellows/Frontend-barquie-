import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaTshirt, FaClipboardList, FaUsers, FaEdit, FaTrash } from "react-icons/fa";

const AdminDashboard = () => {
  const [activePanel, setActivePanel] = useState("products");
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    
    const fetchData = async () => {
      try {
        let endpoint = "";
        switch (activePanel) {
          case "orders":
            endpoint = "http://localhost:5000/orders";
            break;
          case "users":
            endpoint = "http://localhost:5000/users";
            break;
          case "products":
            endpoint = "http://localhost:5000/products";
            break;
          default:
            return;
        }

        const response = await fetch(endpoint);
        const data = await response.json();
        
        if (activePanel === "orders") setOrders(data);
        else if (activePanel === "users") setUsers(data);
        else if (activePanel === "products") setProducts(data);
      } catch (err) {
        console.error(`Error fetching ${activePanel}:`, err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [activePanel]);

  const handleDeleteProduct = async (productId) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this product?");
    if (!confirmDelete) return;

    try {
      const response = await fetch(`http://localhost:5000/product/${productId}`, {
        method: 'DELETE',
      });
      
      if (response.ok) {
        setProducts(products.filter(product => product._id !== productId));
      } else {
        console.error('Failed to delete product');
      }
    } catch (error) {
      console.error('Error deleting product:', error);
    }
  };

  const renderProductsPanel = () => (
    <div className="p-4">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h2 className="text-2xl font-bold">Products Management</h2>
        <button
          className="bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded transition duration-300 whitespace-nowrap"
          onClick={() => navigate("/add-product")}
        >
          Add New Product
        </button>
      </div>
      
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-gray-900"></div>
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-10">
          <p className="text-gray-500">No products found.</p>
        </div>
      ) : (
        <div className="sm:overflow-x-auto bg-white rounded-lg shadow">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {products.map((product) => (
                <tr key={product._id} className="hover:bg-gray-50 transition duration-150">
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      {product.images?.[0] && (
                        <img 
                          src={product.images[0]} 
                          alt={product.title}
                          className="h-10 w-10 rounded-full object-cover"
                        />
                      )}
                      <div>
                        <div className="text-sm font-medium text-gray-900">{product.title}</div>
                        <div className="text-xs text-gray-500">{product.sku}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="text-sm text-gray-900">PKR {product.price}</div>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="text-sm text-gray-900 capitalize">{product.type}</div>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm font-medium flex gap-4">
                    <button
                      onClick={() => navigate(`/edit-product/${product._id}`)}
                      className="text-blue-600 hover:text-blue-900"
                      title="Edit"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={() => handleDeleteProduct(product._id)}
                      className="text-red-600 hover:text-red-900"
                      title="Delete"
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );

  const panels = {
    products: renderProductsPanel(),
    orders: (
      <div className="p-4">
        <h2 className="text-2xl font-bold mb-4">Orders Panel</h2>
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-gray-900"></div>
          </div>
        ) : orders.length === 0 ? (
          <p className="text-gray-500">No orders found.</p>
        ) : (
          <div className="sm:overflow-x-auto bg-white rounded-lg shadow">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order ID</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {orders.map((order) => (
                  <tr key={order._id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">#{order._id.slice(-6)}</td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{order.firstName} {order.lastName}</div>
                      <div className="text-sm text-gray-500">{order.email}</div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                        {order.status || "Processing"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    ),
    users: (
      <div className="p-4">
        <h2 className="text-2xl font-bold mb-4">Users Panel</h2>
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-gray-900"></div>
          </div>
        ) : users.length === 0 ? (
          <p className="text-gray-500">No users found.</p>
        ) : (
          <div className="sm:overflow-x-auto bg-white rounded-lg shadow">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User ID</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {users.map((user) => (
                  <tr key={user._id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">{user.email}</td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">{user._id}</td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm font-medium">
                      <button className="text-red-600 hover:text-red-900">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    )
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Mobile sidebar toggle */}
      <button 
        className="absolute top-4 left-4 z-30 text-gray-700 md:hidden p-2 bg-white rounded shadow"
        onClick={() => setSidebarOpen(!sidebarOpen)}
        aria-label="Toggle Sidebar"
      >
        ☰
      </button>

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 bg-gray-800 text-white p-6 w-64 transform md:translate-x-0 transition-transform duration-300 ease-in-out z-20
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:static md:translate-x-0`}>
        <h2 className="text-xl font-bold mb-6">Admin Dashboard</h2>
        <ul>
          <li
            className={`flex items-center gap-2 mb-2 cursor-pointer p-2 rounded ${activePanel === "products" ? "bg-gray-700" : "hover:bg-gray-700"}`}
            onClick={() => {
              setActivePanel("products");
              setSidebarOpen(false);
            }}
          >
            <FaTshirt /> Products
          </li>
          <li
            className={`flex items-center gap-2 mb-2 cursor-pointer p-2 rounded ${activePanel === "orders" ? "bg-gray-700" : "hover:bg-gray-700"}`}
            onClick={() => {
              setActivePanel("orders");
              setSidebarOpen(false);
            }}
          >
            <FaClipboardList /> Orders
          </li>
          <li
            className={`flex items-center gap-2 mb-2 cursor-pointer p-2 rounded ${activePanel === "users" ? "bg-gray-700" : "hover:bg-gray-700"}`}
            onClick={() => {
              setActivePanel("users");
              setSidebarOpen(false);
            }}
          >
            <FaUsers /> Users
          </li>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-6 overflow-y-auto ml-0 md:ml-64">
        {panels[activePanel]}
      </main>
    </div>
  );
};

export default AdminDashboard;
