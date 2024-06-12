import express from "express"
import validator from "../../middleware/validator"

import { peerAssessmentValidator } from "./peerAssessment.validator"
import { peerAssessmentController } from "./peerAssessment.controller"
import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"
import { peerAssessmentController } from "./peerAssessment.controller"
import { peerAssessmentValidator } from "./peerAssessment.validator"

export const peerAssessmentRouter = express.Router()

// get all peer assessments
peerAssessmentRouter.get(
  "/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  peerAssessmentController.getAllPeerAssessments
)

// get peer assessment by id
peerAssessmentRouter.get(
  "/:id",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  peerAssessmentController.getPeerAssessmentById
)

// get all peer assessment of a specific assesser
peerAssessmentRouter.get(
  "/assesser/:id",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  peerAssessmentController.getPeerAssessmentsByAssesserId
)

// get all peer assessments of specified assessed
peerAssessmentRouter.get(
  "/assessed/:id",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  peerAssessmentController.getPeerAssessmentsByAssessedId
)

// get the average peer assessment grades of a specific course
peerAssessmentRouter.get(
  "/course/:id/grades-average",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  peerAssessmentController.calculateUsersGradesAverageOnCourseByCourseId
)

// create a new peer assessment
peerAssessmentRouter.post(
  "/",
  validator(peerAssessmentValidator.createPeerAssessment),
  validator(peerAssessmentValidator.createPeerAssessment),
  peerAssessmentController.createNewPeerAssessment
)
