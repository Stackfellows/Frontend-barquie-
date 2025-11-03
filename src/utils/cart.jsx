// utils/cart.js

export const getCart = () => {
    const cart = localStorage.getItem("cart");
    return cart ? JSON.parse(cart) : [];
};

export const addToCart = (product, quantity = 1) => {
    const cart = getCart();
    const existingIndex = cart.findIndex(item => item.id === product.id);

    if (existingIndex !== -1) {
        cart[existingIndex].quantity += quantity;
    } else {
        cart.push({ ...product, quantity });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
};

export const removeFromCart = (productId) => {
    const cart = getCart().filter(item => item.id !== productId);
    localStorage.setItem("cart", JSON.stringify(cart));
};

export const clearCart = () => {
    localStorage.removeItem("cart");
};
