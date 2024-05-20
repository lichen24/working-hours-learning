import { applicationController } from "./application.controller";
import express from "express";
import validator from "../../middleware/validator";
import { applicationValidator } from "./application.validator";
import { authMiddleware } from "../../middleware/auth";

export const applicationRouter = express.Router();

applicationRouter.post(
  "/",
  authMiddleware.verifyOrThrow,
  validator(applicationValidator.createApplicationValidation),
  applicationController.createApplication
);

applicationRouter.get(
  "/",
  authMiddleware.verifyOrThrow,
  validator(applicationValidator.getApplicationValidation),
  applicationController.getApplication
);
