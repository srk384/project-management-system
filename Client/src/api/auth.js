import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

// Login user
export const loginUser = async (credentials) => {
  try {
    const response = await API.post("/auth/login", credentials);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

// Register user
export const registerUser = async (userData) => {
  try {
    const response = await API.post("/auth/register", userData);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

// Get all users (Admin/ProjectManager only)
export const getUsers = async () => {
  try {
    const response = await API.get("/auth/users");
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

// Update user role (Admin only)
export const updateUserRole = async (userId, role) => {
  try {
    const response = await API.put(`/auth/users/${userId}/role`, { role });
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

// Delete user (Admin only)
export const deleteUser = async (userId) => {
  try {
    const response = await API.delete(`/auth/users/${userId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};

export default API;
