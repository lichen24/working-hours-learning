import { applicationController } from "./application.controller";
import express from "express";
import validator from "../../middleware/validator";
import { applicationValidator } from "./application.validator";
import { authMiddleware } from "../../middleware/auth";

export const authRouter = express.Router();

authRouter.post(
  "/",
  authMiddleware.verifyOrThrow,
  validator(applicationValidator.createApplicationValidation),
  applicationController.createApplication
);

authRouter.get(
  "/",
  authMiddleware.verifyOrThrow,
  validator(applicationValidator.getApplicationValidation),
  applicationController.getApplication
);
