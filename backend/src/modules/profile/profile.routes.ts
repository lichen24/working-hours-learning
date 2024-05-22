import express from "express";
import { authMiddleware } from "../../middleware/auth";
import validator from "../../middleware/validator";
import { profileValidator } from "./profile.validator";
import { profileController } from "./profile.controller";

export const profileRouter = express.Router();

profileRouter.get(
  "/",
  authMiddleware.verifyOrThrow,
  profileController.getProfileById
);

profileRouter.get(
  "/:userId(^[0-9]{19}$)",
  authMiddleware.verifyOrThrow,
  profileController.getProfileById
);

profileRouter.put(
  "/",
  authMiddleware.verifyOrThrow,
  validator(profileValidator.updateProfileValidator),
  profileController.updateProfile
);
