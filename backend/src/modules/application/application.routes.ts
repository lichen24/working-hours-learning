import express from "express"
import { authMiddleware } from "../../middleware/auth"
import validator from "../../middleware/validator"
import { applicationController } from "./application.controller"
import { applicationValidator } from "./application.validator"
import { permissionMiddleware } from "../../middleware/permission"

export const applicationRouter = express.Router()

// Function to get all applications
applicationRouter.get(
  "/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  applicationController.getAllApplications
)

// Get project application by id
applicationRouter.get(
  "/:applicationId",
  authMiddleware.verifyOrThrow,
  validator(applicationValidator.getApplicationValidator),
  applicationController.getApplication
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
  applicationController.updateApplication
)

// Delete an application by its ID
applicationRouter.delete(
  "/:applicationId",
  authMiddleware.verifyOrThrow,
  validator(applicationValidator.getApplicationValidator),
  applicationController.deleteApplication
)
