import express from "express"
import { authMiddleware } from "../../middleware/auth"
import validator from "../../middleware/validator"
import { studentProfileRouter } from "./studentProfile/studentProfile.router"
import { userController } from "./user.controller"
import { userValidator } from "./user.validator"

export const userRouter = express.Router()

userRouter.use("/student-profile", studentProfileRouter)

userRouter.post(
  "/",
  validator(userValidator.createUserValidation),
  userController.createUser
)

userRouter.post(
  "/update",
  validator(userValidator.updateUserValidation),
  userController.updateUser
)

userRouter.get("/image/:userId", userController.getUserProfileImage)

userRouter.get(
  "/:userId",
  authMiddleware.verifyOrThrow,
  validator(userValidator.getUserValidation),
  userController.getUser
)
