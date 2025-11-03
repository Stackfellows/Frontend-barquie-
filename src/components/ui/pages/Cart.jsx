import React, { useEffect, useState } from 'react';
import { getCart, removeFromCart } from "../../../utils/cart"; // Adjust path if needed
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    setCartItems(getCart());
  }, []);

  const handleRemove = (id) => {
    removeFromCart(id);
    setCartItems(getCart());
  };

  const increaseQty = (id) => {
    const updated = cartItems.map(item =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    );
    localStorage.setItem("cart", JSON.stringify(updated));
    setCartItems(updated);
  };

  const decreaseQty = (id) => {
    const updated = cartItems.map(item =>
      item.id === id && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item
    );
    localStorage.setItem("cart", JSON.stringify(updated));
    setCartItems(updated);
  };

  // const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="fixed inset-0 flex justify-end z-50 bg-white bg-opacity-20">
      <div className="w-full max-w-md bg-gray-100 text-white flex flex-col relative">
        {/* Close button */}
        <button
          className="absolute top-4 right-4 text-black text-2xl font-bold hover:text-red-600"
          onClick={() => navigate('/')}
        >
          &times;
        </button>

        <div className="p-6 pt-16 flex-grow overflow-y-auto">
          <h2 className="text-2xl font-semibold mb-2 border-b border-gray-300 pb-2 text-black">CART</h2>

          {cartItems.length === 0 ? (
            <div className="text-center text-black mt-10">
              <p className="text-lg font-medium">Your cart is empty.</p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="flex gap-4 text-black p-4 border-b">
                <img src={item.image} alt={item.title} className="w-20 h-28 object-cover rounded-md" />
                <div className="flex flex-col flex-1">
                  <p className="text-xs uppercase text-gray-500">{item.type}</p>
                  <h3 className="font-medium">{item.title}</h3>
                  <p className="font-bold text-sm mt-1">PKR {item.price.toLocaleString()}</p>
                  <p className="text-sm text-gray-500">Size: {item.size}</p>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center space-x-2 border border-gray-300 rounded px-2">
                      <button onClick={() => decreaseQty(item.id)} className="text-xl font-bold">−</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => increaseQty(item.id)} className="text-xl font-bold">+</button>
                    </div>
                    <button onClick={() => handleRemove(item.id)} className="text-red-500 text-sm underline">
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="px-4 py-6 border-t text-black">
            <p className="text-sm">Taxes and shipping calculated at checkout</p>
            {/* <p className="font-bold text-lg mb-2">Total: PKR {total.toLocaleString()}</p> */}
            <button onClick={()=>  navigate("/order-form")} className="w-full bg-black text-white py-2 rounded-md">
            CHECKOUT
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
