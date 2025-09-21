import axios from "axios";
import { toast } from "react-toastify";

const API = axios.create({
  baseURL: "http://localhost:5000/api", // adjust if needed
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

export const getTasks = (projectId) =>
  API.get(`/tasks${projectId ? `?project=${projectId}` : ''}`).catch((error) => {
    console.error("Error:", error.response.data);
  });

export const getAllTasks = () =>
  API.get("/tasks").catch((error) => {
    console.error("Error:", error.response.data);
  });

export const getMyTasks = () =>
  API.get("/tasks").catch((error) => {
    console.error("Error:", error.response.data);
  });

export const createTask = (data) =>
  API.post("/tasks", data)
    .then(() => toast.success("Task Created!"))
    .catch((error) => {
      console.error("Error:", error.response.data);
      toast.error(error.response.data?.message || "Something went wrong");
    });

export const updateTask = (taskId, data) =>
  API.put(`/tasks/${taskId}`, data)
    .then(() => toast.success("Task Updated!"))
    .catch((error) => {
      console.error("Error:", error.response.data);
      toast.error(error.response.data?.message || "Something went wrong");
    });

export const deleteTask = (taskId) =>
  API.delete(`/tasks/${taskId}`)
    .then(() => toast.success("Task Deleted!"))
    .catch((error) => {
      console.error("Error:", error.response.data);
      toast.error(error.response.data?.message || "Something went wrong");
    });
