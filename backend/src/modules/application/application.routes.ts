import { validator } from "@/middleware/validator"
import express from "express"
import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"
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

//Function to get all open applications
applicationRouter.get(
  "/open/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  applicationController.getAllOpenApplications
)

//Function to get count of open applications
applicationRouter.get(
  "/open/count",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  applicationController.getCountOfOpenApplications
)

// Function to get all applications for a user
applicationRouter.get(
  "/user/:userId",
  authMiddleware.verifyOrThrow,
  validator(applicationValidator.getApplicationsByUserIdValidator),
  applicationController.getApplicationsByUserId
)

// Get application by id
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
  validator(applicationValidator.getApplicationByProjectIdValidator),
  applicationController.getApplicationsByProjectId
)

// Get all open positions on a project
applicationRouter.get(
  "/open-positions/:openPositionId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isPM,
  validator(applicationValidator.getOpenPositionValidator),
  applicationController.getOpenPosition
)

// Get the count of open positions for each role in a project
applicationRouter.get(
  "/open-positions/count/:projectId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(applicationValidator.getApplicationByProjectIdValidator),
  applicationController.getOpenPositionsOnProjectCount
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
