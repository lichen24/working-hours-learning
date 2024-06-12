import express from "express"
import validator from "../../middleware/validator"

import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"
import { peerAssessmentController } from "./peerAssessment.controller"
import { peerAssessmentValidator } from "./peerAssessment.validator"

export const peerAssessmentRouter = express.Router()

peerAssessmentRouter.get(
  "/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  peerAssessmentController.getAllPeerAssessments
)

peerAssessmentRouter.get(
  "/:id",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  peerAssessmentController.getPeerAssessmentById
)

peerAssessmentRouter.get(
  "/assesser/:id",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  peerAssessmentController.getPeerAssessmentsByAssesserId
)

peerAssessmentRouter.get(
  "/assessed/:id",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  peerAssessmentController.getPeerAssessmentsByAssessedId
)

peerAssessmentRouter.get(
  "/course/:id/grades-average",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  peerAssessmentController.calculateUsersGradesAverageOnCourseByCourseId
)

peerAssessmentRouter.post(
  "/",
  validator(peerAssessmentValidator.createPeerAssessment),
  peerAssessmentController.createNewPeerAssessment
)
