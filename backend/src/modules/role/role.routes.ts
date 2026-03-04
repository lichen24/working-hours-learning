import express from "express"
import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"
import { validator } from "../../middleware/validator"
import { roleController } from "./role.controller"
import { roleValidator } from "./role.validator"

export const roleRouter = express.Router()

// Fetch all roles
roleRouter.get(
  "/",
  authMiddleware.verifyOrThrow,
  validator(roleValidator.getPaginatedRolesValidator),
  roleController.getAllRoles
)

// Fetch all role types
roleRouter.get(
  "/role-type/getAll/",
  authMiddleware.verifyOrThrow,
  roleController.getAllRoleTypes
)

// Fetch a role by ID
roleRouter.get(
  "/:roleId",
  authMiddleware.verifyOrThrow,
  validator(roleValidator.getRoleValidator),
  roleController.getRoleById
)

// Create role type
roleRouter.post(
  "/role-type/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(roleValidator.createRoleTypeValidator),
  roleController.createRoleType
)

// Create a new role
roleRouter.post(
  "/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(roleValidator.createRoleValidator),
  roleController.createRole
)

// Update a role by ID
roleRouter.put(
  "/:roleId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(roleValidator.updateRoleValidator),
  roleController.updateRoleById
)

// Add a role to a user by user ID
roleRouter.put(
  "/user/:userId",
  authMiddleware.verifyOrThrow,
  validator(roleValidator.addRoleOnUserValidator),
  roleController.addRoleOnUserByUserId
)

// Add many roles to a user by user ID
roleRouter.put(
  "/user/:userId/many",
  authMiddleware.verifyOrThrow,
  validator(roleValidator.addManyRoleOnUserValidator),
  roleController.addManyRoleOnUserByUserId
)

// Remove a role from a user by user ID
roleRouter.delete(
  "/user/:userId",
  authMiddleware.verifyOrThrow,
  validator(roleValidator.removeRoleOnUserValidator),
  roleController.removeRoleOnUserByUserId
)

// Remove many roles from a user
roleRouter.delete(
  "/remove/remove-many-from-user/",
  authMiddleware.verifyOrThrow,
  validator(roleValidator.removeManyRoleOnUserValidator),
  roleController.removeManyRoleOnUserByUserId
)

// Delete a role by ID
roleRouter.delete(
  "/:roleId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(roleValidator.deleteRoleValidator),
  roleController.deleteRoleById
)

// Delete role type by name
roleRouter.delete(
  "/role-type/:name",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(roleValidator.deleteRoleTypeValidator),
  roleController.deleteRoleType
)
