import express from "express";
import validator from "../../middleware/validator";
import { userValidator } from "./user.validator";
import { userController } from "./user.controller";
import { authMiddleware } from "../../middleware/auth";

export const userRouter = express.Router();

userRouter.post(
  "/",
  validator(userValidator.createUserValidation),
  userController.createUser
);

userRouter.get(
  "/self",
  authMiddleware.verifyOrThrow,
  userController.getSelf
);

userRouter.get(
  "/:userId",
  authMiddleware.verifyOrThrow,
  userController.getUserById
);