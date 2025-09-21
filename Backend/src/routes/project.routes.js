import express from "express";
import {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject,
} from "../controllers/project.controller.js";

import { protect } from "../middlewares/auth.middleware.js";
import { authorizeRoles } from "../middlewares/role.middleware.js";

const router = express.Router();

router.use(protect); // All routes require auth

router.route("/")
  .get(getProjects)
  .post(authorizeRoles("Admin", "ProjectManager"), createProject);

router.route("/:id")
  .get(getProjectById)
  .put(authorizeRoles("Admin", "ProjectManager"), updateProject)
  .delete(authorizeRoles("Admin", "ProjectManager"), deleteProject);

export default router;
