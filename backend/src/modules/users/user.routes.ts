import { authMiddleware } from "@/middleware/auth"
import { permissionMiddleware } from "@/middleware/permission"
import { validator } from "@/middleware/validator"
import express from "express"
import { studentProfileRouter } from "./studentProfile/studentProfile.router"
import { userController } from "./user.controller"
import { userValidator } from "./user.validator"

export const userRouter = express.Router()

// Student Profile routes
userRouter.use("/student-profile", studentProfileRouter)

// Get user by user's ID
userRouter.get(
  "/:userId",
  authMiddleware.verifyOrThrow,
  validator(userValidator.getUserValidator),
  userController.getUser
)

// Get user's profile image
userRouter.get(
  "/image/:userId",
  validator(userValidator.getUserByIdValidator),
  userController.getUserProfileImage
)

//Get count of avaible for project
userRouter.get(
  "/count/availableCount",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(userValidator.getCounts),
  userController.getAvaibleForProjectCount
)

//Get active student as admin
userRouter.get(
  "/admin/:studentActivitytStatus",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(userValidator.getUsersAdminValidator),
  userController.getUsersAdmin
)
// Create a new user aka. register
userRouter.post(
  "/",
  validator(userValidator.createUserValidator),
  userController.createAccount
)

// Create user as admin
userRouter.post(
  "/admin/create",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(userValidator.adminCreateUserValidator),
  userController.createAccount
)

// Update user
userRouter.put(
  "/update",
  authMiddleware.verifyOrThrow,
  validator(userValidator.updateUserValidator),
  userController.updateUser
)

// Email confirmation route
userRouter.put(
  "/confirm-email",
  validator(userValidator.confirmUserEmailValidator),
  userController.confirmUserEmail
)

// Delete user
userRouter.delete(
  "/delete/:userId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  validator(userValidator.getUserByIdValidator),
  userController.deleteUser
)

// Request password reset
userRouter.post(
  "/request-password-reset",
  validator(userValidator.requestPasswordResetValidator),
  userController.requestPasswordReset
)

// Reset password with token
userRouter.post(
  "/reset-password",
  validator(userValidator.resetPasswordValidator),
  userController.resetPassword
)
