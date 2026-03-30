import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/api",
});

// Add token automatically (for secure APIs)
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");

  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }

  return req;
});

export default API;