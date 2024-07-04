import express from "express"
import validator from "../../middleware/validator"
import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"
import { peerAssessmentController } from "./peerAssessment.controller"
import { peerAssessmentValidator } from "./peerAssessment.validator"

export const peerAssessmentRouter = express.Router()

// Create a new peer assessment
peerAssessmentRouter.post(
  "/:projectId/:assessedId",
  authMiddleware.verifyOrThrow,
  validator(peerAssessmentValidator.createPeerAssessmentValidation),
  peerAssessmentController.createNewPeerAssessment
)

// Get all peer assessments
peerAssessmentRouter.get(
  "/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  peerAssessmentController.getAllPeerAssessments
)

// Get peer assessment by it's ID
peerAssessmentRouter.get(
  "/:id",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  validator(peerAssessmentValidator.getPeerAssessmentValidation),
  peerAssessmentController.getPeerAssessmentById
)

// Get all peer assessment by specific assesser's ID
peerAssessmentRouter.get(
  "/assesser/:id",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  validator(peerAssessmentValidator.getPeerAssessmentValidation),
  peerAssessmentController.getPeerAssessmentsByAssesserId
)

// Get all peer assessments by specific assessed's ID
peerAssessmentRouter.get(
  "/assessed/:id",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  validator(peerAssessmentValidator.getPeerAssessmentValidation),
  peerAssessmentController.getPeerAssessmentsByAssessedId
)

// Get the average peer assessment grades of a specific course
peerAssessmentRouter.get(
  "/course/:id/grades-average",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  validator(peerAssessmentValidator.getPeerAssessmentValidation),
  peerAssessmentController.calculateUsersGradesAverageOnCourseByCourseId
)
