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

export const getProjects = () =>
  API.get("/projects").catch((error) => {
    console.error("Error:", error.response?.data);
  });

export const getProjectById = (id) =>
  API.get(`/projects/${id}`).catch((error) => {
    console.error("Error:", error.response?.data);
    throw error;
  });

export const createProject = (data) =>
  API.post("/projects", data)
    .then(() => toast.success("Project Created!"))
    .catch((error) => {
      console.error("Error:", error.response.data);
      toast.error(error.response.data?.message || "Something went wrong");
    });

export const updateProject = (id, data) =>
  API.put(`/projects/${id}`, data)
    .then(() => toast.success("Project Updated!"))
    .catch((error) => {
      console.error("Error:", error.response.data);
      toast.error(error.response.data?.message || "Something went wrong");
    });

export const deleteProject = (id) =>
  API.delete(`/projects/${id}`)
    .then(() => toast.success("Project Deleted!"))
    .catch((error) => {
      console.error("Error:", error.response.data);
      toast.error(error.response.data?.message || "Something went wrong");
    });
