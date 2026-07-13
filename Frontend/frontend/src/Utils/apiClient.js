// src/utils/apiClient.js

const BASE_HEADERS = {
  "Content-Type": "application/json",
};

export const apiRequest = async (url, options = {}) => {
  const token = localStorage.getItem("token"); // token yahi se uthega

  const headers = {
    ...BASE_HEADERS,
    ...options.headers,
    ...(token ? { Authorization: `Bearer ${token}` } : {}), // token auto-attach
  };

  const response = await fetch(url, {
    ...options,
    headers,
  });

  // agar token invalid/expired hai, backend 401 dega
  if (response.status === 401) {
    localStorage.removeItem("token");
    window.location.href = "/login"; // force redirect
    return;
  }

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || "Something went wrong");
  }

  return response.json();
};
