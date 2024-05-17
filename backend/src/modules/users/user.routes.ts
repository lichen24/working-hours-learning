import express from "express";
import validator from "../../middleware/validator";
import { userValidation } from "./user.validation";
import { userController } from "./user.controller";

export const userRouter = express.Router();

userRouter.post(
  "/",
  validator(userValidation.createUserValidation),
  userController.createUser
);
