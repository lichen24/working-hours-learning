import express from "express";
import validator from "../../middleware/validator";
import { userValidation } from "./user.validator";
import { userController } from "./user.controller";
import { authMiddleware } from "../../middleware/auth";

export const userRouter = express.Router();

userRouter.post(
  "/",
  validator(userValidation.createUserRouteValidation),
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