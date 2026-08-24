import { createContext, useContext, useMemo, useState } from "react";
import { api } from "../services/api.js";

const CartContext = createContext(null);

const EMPTY_CART = { items: [], subtotal: 0, item_count: 0 };

export function CartProvider({ children }) {
  const [cart, setCart] = useState(EMPTY_CART);
  const [coupon, setCoupon] = useState(null);
  const [message, setMessage] = useState("");

  const value = useMemo(
    () => ({
      cart,
      coupon,
      message,
      setMessage,
      addToCart: async (productId, quantity = 1) => {
        // TODO STUDENT:
        // Call api.addToCart(productId, quantity)
        // Then call api.getCart() and setCart with the result.
        // Show errors from the API. Do not invent a successful cart.
        setMessage("Workshop task: Implement cart functionality.");
        throw new Error("Workshop task: Implement cart functionality.");
      },
      updateQuantity: async (itemId, quantity) => {
        // TODO STUDENT: Call api.updateCartItem(itemId, quantity) and refresh the cart.
        setMessage("Workshop task: Implement cart functionality.");
        throw new Error("Workshop task: Implement cart functionality.");
      },
      removeItem: async (itemId) => {
        // TODO STUDENT: Call api.removeCartItem(itemId) and refresh the cart.
        setMessage("Workshop task: Implement cart functionality.");
        throw new Error("Workshop task: Implement cart functionality.");
      },
      applyCoupon: async (code) => {
        // TODO STUDENT: Call api.applyCoupon(code) and store the result in coupon state.
        setMessage("Workshop task: Implement coupon functionality.");
        throw new Error("Workshop task: Implement coupon functionality.");
      },
    }),
    [cart, coupon, message]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }
  return context;
}
