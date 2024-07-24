import express from "express"
import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"
import validator from "../../middleware/validator"
import { applicationController } from "./application.controller"
import { applicationValidator } from "./application.validator"

export const applicationRouter = express.Router()

// Function to get all applications
applicationRouter.get(
  "/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  applicationController.getAllApplications
)

// Function to get all applications by user's ID
applicationRouter.get(
  "/user/:userId",
  authMiddleware.verifyOrThrow,
  validator(applicationValidator.getApplicationsByUserIdValidator),
  applicationController.getApplicationsByUserId
)

// Get project application by id
// TODO: Check that person matches the applicant unless the person is PM, admin or teacher
applicationRouter.get(
  "/:applicationId",
  authMiddleware.verifyOrThrow,
  validator(applicationValidator.getApplicationValidator),
  applicationController.getApplication
)

// Get application by project's ID
// TODO: Check that PM is on the project
applicationRouter.get(
  "/project/:projectId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isPM,
  validator(applicationValidator.getApplicationByProjectId),
  applicationController.getApplicationsByProjectId
)

// Create a new application for a project
applicationRouter.post(
  "/",
  authMiddleware.verifyOrThrow,
  validator(applicationValidator.createApplicationValidator),
  applicationController.createApplication
)

// Update an application by its ID
// TODO: Check that person matches the applicant
applicationRouter.put(
  "/:applicationId",
  authMiddleware.verifyOrThrow,
  validator(applicationValidator.updateApplicationValidator),
  applicationController.updateApplication
)

// Delete an application by its ID
// TODO: Check that person matches the applicant
applicationRouter.delete(
  "/:applicationId",
  authMiddleware.verifyOrThrow,
  validator(applicationValidator.getApplicationValidator),
  applicationController.deleteApplication
)
