import express from "express"
import { authMiddleware } from "../../middleware/auth"
import validator from "../../middleware/validator"
import { applicationController } from "./application.controller"
import { applicationValidator } from "./application.validator"
import { permissionMiddleware } from "../../middleware/permission"

export const applicationRouter = express.Router()

// Get project application by id
applicationRouter.get(
  "/:applicationId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isPM,
  validator(applicationValidator.getApplicationValidator),
  applicationController.getApplicationById
)

// Create a new application for a project
applicationRouter.post(
  "/",
  authMiddleware.verifyOrThrow,
  validator(applicationValidator.createApplicationValidator),
  applicationController.createApplication
)

// Update an application by its ID
applicationRouter.put(
  "/:applicationId",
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
