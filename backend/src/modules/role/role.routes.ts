import { validator } from "@/middleware/validator"
import express from "express"
import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"
import { roleController } from "./role.controller"
import { roleValidator } from "./role.validator"

export const roleRouter = express.Router()

// Get all roles
roleRouter.get("/", authMiddleware.verifyOrThrow, roleController.getAllRoles)

// Get role by ID
roleRouter.get(
  "/:roleId",
  authMiddleware.verifyOrThrow,
  validator(roleValidator.getRoleValidator),
  roleController.getRole
)

// Create a role
roleRouter.post(
  "/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(roleValidator.createRoleValidator),
  roleController.createRole
)

//Update a role
roleRouter.put(
  "/:roleId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(roleValidator.updateRoleValidator),
  roleController.updateRole
)

//add role on a user
roleRouter.put(
  "/:userId/add",
  authMiddleware.verifyOrThrow,
  validator(roleValidator.addRoleOnUserValidator),
  roleController.addRoleOnUser
)

//Remove role from user
roleRouter.delete(
  "/:userId/remove",
  authMiddleware.verifyOrThrow,
  validator(roleValidator.removeRoleOnUserValidator),
  roleController.removeRoleOnUser
)

//Delete a role
roleRouter.delete(
  "/:roleId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(roleValidator.getRoleValidator),
  roleController.deleteRole
)
