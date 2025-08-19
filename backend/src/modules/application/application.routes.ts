import express from "express"
import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"
import { validator } from "../../middleware/validator"
import { applicationController } from "./application.controller"
import { applicationValidator } from "./application.validator"

export const applicationRouter = express.Router()

// Fetch all applications
applicationRouter.get(
  "/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(applicationValidator.getAllApplicationsValidator),
  applicationController.getAllApplications
)

// Fetch an application by ID
applicationRouter.get(
  "/:applicationId",
  authMiddleware.verifyOrThrow,
  validator(applicationValidator.getApplicationValidator),
  applicationController.getApplicationById
)

// Fetch all open applications
applicationRouter.get(
  "/open/all",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  applicationController.getAllOpenApplications
)

// Fetch count of open applications
applicationRouter.get(
  "/open/count",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  applicationController.getCountOfOpenApplications
)

// Fetch all applications by user ID
applicationRouter.get(
  "/user/:userId",
  authMiddleware.verifyOrThrow,
  validator(applicationValidator.getApplicationsByUserIdValidator),
  applicationController.getApplicationsByUserId
)

// Fetch all applications by project ID
applicationRouter.get(
  "/project/:projectId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isSM,
  validator(applicationValidator.getApplicationsByProjectIdValidator),
  applicationController.getApplicationsByProjectId
)

// Fetch open position details by position ID
applicationRouter.get(
  "/open-positions/:openPositionId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isSM,
  validator(applicationValidator.getOpenPositionValidator),
  applicationController.getOpenPosition
)

// Fetch open position count of a project
applicationRouter.get(
  "/open-positions/count/:projectId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(applicationValidator.getCountOfOpenPositionsOnProjectValidator),
  applicationController.getCountOfOpenPositionsOnProject
)

// Create a new application
applicationRouter.post(
  "/",
  authMiddleware.verifyOrThrow,
  validator(applicationValidator.createApplicationValidator),
  applicationController.createApplication
)

// Update an application by ID
applicationRouter.put(
  "/:applicationId",
  authMiddleware.verifyOrThrow,
  validator(applicationValidator.updateApplicationValidator),
  applicationController.updateApplicationById
)

// Reject application by project ID
applicationRouter.put(
  "/:applicationId/reject",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(applicationValidator.getApplicationValidator),
  applicationController.rejectApplication
)

// Accept an application for a project by ID
applicationRouter.put(
  "/:applicationId/accept",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(applicationValidator.acceptApplicationValidator),
  applicationController.acceptApplication
)

// Reject all open applications
applicationRouter.put(
  "/open/reject",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  applicationController.rejectAllOpenApplications
)

// Delete an application by ID
applicationRouter.delete(
  "/:applicationId",
  authMiddleware.verifyOrThrow,
  validator(applicationValidator.deleteApplicationValidator),
  applicationController.deleteApplicationById
)
