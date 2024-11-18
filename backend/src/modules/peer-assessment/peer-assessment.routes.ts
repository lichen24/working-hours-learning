import express from "express"
import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"
import { validator } from "../../middleware/validator"
import { peerAssessmentController } from "./peer-assessment.controller"
import { peerAssessmentValidator } from "./peer-assessment.validator"

export const peerAssessmentRouter = express.Router()

// TODO: Peer assessment averages by year, role, study track, other?

// Get all peer assessments
peerAssessmentRouter.get(
  "/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  peerAssessmentController.getAllPeerAssessments
)

// Get peer assessment by it's ID
peerAssessmentRouter.get(
  "/:assessmentId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  validator(peerAssessmentValidator.getPeerAssessmentByIdValidator),
  peerAssessmentController.getPeerAssessmentById
)

// Get all peer assessment by specific assessor's ID
peerAssessmentRouter.get(
  "/assessor/:userId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  validator(peerAssessmentValidator.getPeerAssessmentByUserIdValidator),
  peerAssessmentController.getPeerAssessmentsByAssessorId
)

// Get all peer assessments by specific assessed's ID
peerAssessmentRouter.get(
  "/assessed/:userId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  validator(peerAssessmentValidator.getPeerAssessmentByUserIdValidator),
  peerAssessmentController.getPeerAssessmentsByAssessedId
)

// Get the average peer assessment grades of a specific course
peerAssessmentRouter.get(
  "/course/:courseId/grades-average",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  validator(peerAssessmentValidator.getPeerAssessmentByCourseIdValidator),
  peerAssessmentController.calculateUsersGradesAverageOnCourseByCourseId
)

// Create a new peer assessment
peerAssessmentRouter.post(
  "/:projectId/:assessedId",
  authMiddleware.verifyOrThrow,
  validator(peerAssessmentValidator.createPeerAssessmentValidator),
  peerAssessmentController.createNewPeerAssessment
)
