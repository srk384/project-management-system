import express from "express";
import {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
} from "../controllers/task.controller.js";
import { protect } from "../middlewares/auth.middleware.js";
import { authorizeRoles } from "../middlewares/role.middleware.js";

const router = express.Router();

router.use(protect);

router.route("/")
  .get(getTasks)
  .post(authorizeRoles("Admin", "ProjectManager"), createTask);

router.route("/:id")
  .put(updateTask) // handled inside controller based on role
  .delete(authorizeRoles("Admin", "ProjectManager"), deleteTask);

export default router;
