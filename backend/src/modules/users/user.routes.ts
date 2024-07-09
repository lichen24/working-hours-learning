import express from "express"
import { authMiddleware } from "../../middleware/auth"
import validator from "../../middleware/validator"
import { studentProfileRouter } from "./studentProfile/studentProfile.router"
import { userController } from "./user.controller"
import { userValidator } from "./user.validator"
import { permissionMiddleware } from "../../middleware/permission"

export const userRouter = express.Router()

// Student Profile routes
userRouter.use("/student-profile", studentProfileRouter)

// Create a new user aka. register
userRouter.post(
  "/",
  validator(userValidator.createUserValidation),
  userController.createUser
)

// Update user
userRouter.put(
  "/update",
  authMiddleware.verifyOrThrow,
  validator(userValidator.updateUserValidation),
  userController.updateUser
)

// Email confirmation route
userRouter.put(
  "/confirm-email",
  validator(userValidator.confirmUserEmailValidation),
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

// Get user by user's ID
userRouter.get(
  "/:userId",
  authMiddleware.verifyOrThrow,
  validator(userValidator.getUserValidation),
  userController.getUser
)

// Get user's profile image
userRouter.get(
  "/image/:userId",
  validator(userValidator.getUserByIdValidator),
  userController.getUserProfileImage
)
