import { authMiddleware } from "@/middleware/auth"
import { permissionMiddleware } from "@/middleware/permission"
import { validator } from "@/middleware/validator"
import express from "express"
import { studentProfileRouter } from "./studentProfile/studentProfile.routes"
import { userController } from "./user.controller"
import { userValidator } from "./user.validator"

export const userRouter = express.Router()

// Student Profile routes
userRouter.use("/student-profile", studentProfileRouter)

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
  authMiddleware.permissionCheck,
  validator(userValidator.getUserByIdValidator),
  userController.getUserProfileImageById
)

// Fetch count of users available for a project
userRouter.get(
  "/count/availableCount",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(userValidator.getCounts),
  userController.getAvailableForProjectCount
)

// Fetch users by activity status
userRouter.get(
  "/admin/:studentActivityStatus",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(userValidator.getUsersAdminValidator),
  userController.getUsersAdminByActivityStatus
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
  userController.createAccount
)

// Create a new teacher
userRouter.post(
  "/super-admin/teacher",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isSuperAdmin,
  validator(userValidator.superAdminCreateUserValidator),
  userController.createAccount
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

// Confirm a user's email
userRouter.put(
  "/confirm-email",
  validator(userValidator.confirmUserEmailValidator),
  userController.confirmUserEmail
)

// Delete a user by ID
userRouter.delete(
  "/:userId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  validator(userValidator.getUserByIdValidator),
  userController.deleteUserById
)
