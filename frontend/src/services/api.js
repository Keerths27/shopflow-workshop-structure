const API_BASE = import.meta.env.VITE_API_URL || "";

function readDetail(data) {
  if (!data || data.detail === undefined) {
    return "Something went wrong. Please try again.";
  }
  if (typeof data.detail === "string") {
    return data.detail;
  }
  if (Array.isArray(data.detail)) {
    return data.detail
      .map((item) => (typeof item === "string" ? item : item.msg))
      .join(" ");
  }
  return "Something went wrong. Please try again.";
}

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
      ...options,
    });
  } catch {
    throw new Error("Backend unavailable. Start the API server and try again.");
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(readDetail(data));
  }
  return data;
}

export const api = {
  getProducts: () => request("/api/products"),
  getProduct: (id) => request(`/api/products/${id}`),
  searchProducts: (q) => request(`/api/products/search?q=${encodeURIComponent(q)}`),
  getCart: () => request("/api/cart"),
  addToCart: (productId, quantity = 1) =>
    request("/api/cart", {
      method: "POST",
      body: JSON.stringify({ product_id: productId, quantity }),
    }),
  updateCartItem: (cartItemId, quantity) =>
    request(`/api/cart/${cartItemId}`, {
      method: "PUT",
      body: JSON.stringify({ quantity }),
    }),
  removeCartItem: (cartItemId) => request(`/api/cart/${cartItemId}`, { method: "DELETE" }),
  applyCoupon: (code) =>
    request("/api/coupons/apply", {
      method: "POST",
      body: JSON.stringify({ code }),
    }),
  createOrder: (payload) =>
    request("/api/orders", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  getOrder: (id) => request(`/api/orders/${id}`),
};

export function formatINR(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount || 0);
}
