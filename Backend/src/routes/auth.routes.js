import express from "express";
import { register, login, getUsers, updateUserRole, deleteUser } from "../controllers/auth.controller.js";
import { authorizeRoles } from "../middlewares/role.middleware.js";
import { protect } from "../middlewares/auth.middleware.js";


const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get(
  "/users",
  protect,
  authorizeRoles("Admin", "ProjectManager"),
  getUsers
);

// Admin only routes
router.put(
  "/users/:userId/role",
  protect,
  authorizeRoles("Admin"),
  updateUserRole
);

router.delete(
  "/users/:userId",
  protect,
  authorizeRoles("Admin"),
  deleteUser
);

export default router;
