import axios from "axios";

/**
 * ManFlag Gym — Axios API Instance
 * Base URL points to Laravel backend (php artisan serve)
 * Change VITE_API_BASE_URL in your .env to override.
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  timeout: 10000, // 10 second timeout
});

// ── Request Interceptor ─────────────────────────────────────────────────────
api.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error)
);

// ── Response Interceptor ────────────────────────────────────────────────────
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Return structured error so components can display messages
    if (error.response) {
      return Promise.reject(error.response.data);
    }
    return Promise.reject({
      success: false,
      message: "Cannot connect to server. Please try again later.",
    });
  }
);

// ── API Methods ─────────────────────────────────────────────────────────────

/**
 * POST /api/contact
 * @param {{ name: string, email: string, fitness_goal: string, message: string }} data
 */
export const submitContact = (data) => api.post("/contact", data);

/**
 * POST /api/book-call
 * @param {{ name: string, email: string, goal: string, preferred_date: string, preferred_time: string }} data
 */
export const submitBooking = (data) => api.post("/book-call", data);

export default api;
