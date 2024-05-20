import express from "express";
import validator from "../../middleware/validator";
import { userValidation } from "./user.validation";
import { userController } from "./user.controller";
import { authMiddleware } from "../../middleware/auth";

export const userRouter = express.Router();

userRouter.post(
  "/",
  validator(userValidation.createUserValidation),
  userController.createUser
);

userRouter.get(
  "/:userId",
  authMiddleware.verifyOrThrow,
  userController.getUserById
);

userRouter.get(
  "/self",
  authMiddleware.verifyOrThrow,
  userController.getSelf
);