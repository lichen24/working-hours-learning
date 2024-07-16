import express from "express"
import { authMiddleware } from "../../middleware/auth"
import validator from "../../middleware/validator"
import { applicationController } from "./application.controller"
import { applicationValidator } from "./application.validator"
import { permissionMiddleware } from "../../middleware/permission"

export const applicationRouter = express.Router()

// Get project application by id
applicationRouter.get(
  "/:id",
  authMiddleware.verifyOrThrow,
  validator(applicationValidator.updateApplicationValidator),
  applicationController.updateApplicationById
)

// Delete an application by its ID
applicationRouter.delete(
  "/:applicationId",
  authMiddleware.verifyOrThrow,
  validator(applicationValidator.getApplicationValidator),
  applicationController.deleteApplicationById
)

// Create a new application for a project
applicationRouter.post(
  "/",
  authMiddleware.verifyOrThrow,
  validator(applicationValidator.createApplicationValidator),
  applicationController.createApplication
)
