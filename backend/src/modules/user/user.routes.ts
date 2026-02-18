import express from "express"
import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"
import { validator } from "../../middleware/validator"
import { studentProfileRouter } from "./studentProfile/studentProfile.routes"
import { userController } from "./user.controller"
import { userValidator } from "./user.validator"

export const userRouter = express.Router()

// Student Profile routes
userRouter.use("/student-profile", studentProfileRouter)

// Fetch all users
userRouter.get(
  "/",
  authMiddleware.verifyOrThrow,
  validator(userValidator.getUsersAdminValidator),
  userController.getAllUsers
)

// Fetch a user by ID
userRouter.get(
  "/:userId",
  authMiddleware.verifyOrThrow,
  validator(userValidator.getUserValidator),
  userController.getUserById
)

// Fetch a user's profile image by ID
userRouter.get(
  "/image/:userId",
  authMiddleware.verifyOrThrow,
  validator(userValidator.getUserByIdValidator),
  userController.getUserProfileImageById
)

// Fetch users by activity status
userRouter.get(
  "/admin/students",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(userValidator.getUsersAdminValidator),
  userController.getUsersAdminByActivityStatus
)

// Fetch all student names and IDs
userRouter.get(
  "/admin/users/names",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  userController.getAllUserNamesAndIds
)

// Fetch user privileges
userRouter.get(
  "/admin/privileges",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  userController.getPrivileges
)

// Create a new user
userRouter.post(
  "/",
  validator(userValidator.createUserValidator),
  userController.createAccount
)

// Create a new user as admin
userRouter.post(
  "/admin/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(userValidator.adminCreateUserValidator),
  userController.createAccountAdmin
)

// Create a new teacher
userRouter.post(
  "/super-admin/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isSuperAdmin,
  validator(userValidator.superAdminCreateUserValidator),
  userController.createAccountAdmin
)

// Send password reset request email
userRouter.post(
  "/request-password-reset",
  validator(userValidator.requestPasswordResetValidator),
  userController.requestPasswordReset
)

// Reset password
userRouter.post(
  "/reset-password",
  validator(userValidator.resetPasswordValidator),
  userController.resetPassword
)

// Confirm a user's email
userRouter.put(
  "/confirm-email",
  validator(userValidator.confirmUserEmailValidator),
  userController.confirmUserEmail
)

// Update a user by ID
userRouter.put(
  "/:userId",
  authMiddleware.verifyOrThrow,
  validator(userValidator.updateUserValidator),
  userController.updateUserById
)

// Update multiple user's availability status
userRouter.put(
  "/many/availability",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(userValidator.updateManyUserAvailabilityValidator),
  userController.updateManyUserAvailability
)

// Update user privilege by ID
userRouter.put(
  "/privilege-update/:userId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(userValidator.updateUserPrivilegeValidator),
  userController.updateUserPrivilege
)

// Delete a user by ID
userRouter.delete(
  "/:userId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  validator(userValidator.getUserByIdValidator),
  userController.deleteUserById
)
