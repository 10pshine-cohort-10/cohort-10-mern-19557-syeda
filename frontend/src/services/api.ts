import axios from "axios";

const api = axios.create({
  baseURL:  import.meta.env.VITE_API_BASE_URL || "http://localhost:5001/api",
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const requestUrl = String(error.config?.url ?? "");

    const isAuthRequest =
      requestUrl.includes("/auth/login") ||
      requestUrl.includes("/auth/register");

    const hasToken = Boolean(localStorage.getItem("token"));

    if (status == "401" && hasToken && !isAuthRequest){
     localStorage.removeItem("token");
     window.dispatchEvent(new Event("auth:unauthorized"))  
    }
    return Promise.reject(error)
  }
);

export default api;
