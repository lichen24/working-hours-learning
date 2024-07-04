import express from "express"
import validator from "../../middleware/validator"

import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"
import { peerAssessmentController } from "./peerAssessment.controller"
import { peerAssessmentValidator } from "./peerAssessment.validator"

export const peerAssessmentRouter = express.Router()

// create a new peer assessment
peerAssessmentRouter.post(
  "/",
  authMiddleware.verifyOrThrow,
  validator(peerAssessmentValidator.createPeerAssessmentValidation),
  peerAssessmentController.createNewPeerAssessment
)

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
  validator(peerAssessmentValidator.getByIdsValidation),
  peerAssessmentController.getPeerAssessmentById
)

// get all peer assessment of a specific assesser
peerAssessmentRouter.get(
  "/assesser/:id",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  validator(peerAssessmentValidator.getByIdsValidation),
  peerAssessmentController.getPeerAssessmentsByAssesserId
)

// get all peer assessments of specified assessed
peerAssessmentRouter.get(
  "/assessed/:id",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  validator(peerAssessmentValidator.getByIdsValidation),
  peerAssessmentController.getPeerAssessmentsByAssessedId
)

// get the average peer assessment grades of a specific course
peerAssessmentRouter.get(
  "/course/:id/grades-average",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  validator(peerAssessmentValidator.getByIdsValidation),
  peerAssessmentController.calculateUsersGradesAverageOnCourseByCourseId
)
