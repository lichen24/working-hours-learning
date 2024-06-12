import express from "express"
import validator from "../../middleware/validator"

import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"
import { selfAssessmentController } from "./selfAssessment.controller"
import { selfAssessmentValidator } from "./selfAssessment.validator"

export const selfAssessmentRouter = express.Router()

// get all self assessments
selfAssessmentRouter.get(
  "/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  selfAssessmentController.getAllSelfAssessments
)

// get self assessment by id
selfAssessmentRouter.get(
  "/:id",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  selfAssessmentController.getSelfAssessmentById
)

// get all self assessments of a specific user
selfAssessmentRouter.get(
  "/user/:id",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  selfAssessmentController.getSelfAssessmentsByUserId
)

// get all self assessments for a specific course
selfAssessmentRouter.get(
  "/course/:id",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  selfAssessmentController.getSelfAssessmentsByCourseId
)

// get the average self assessment grades of a specific course
selfAssessmentRouter.get(
  "/course/:id/grades-average",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  selfAssessmentController.calculateUsersGradesAverageOnCourseByCourseId
)

// get self assessment by project id
selfAssessmentRouter.get(
  "/project/:id",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  selfAssessmentController.getSelfAssessmentsByProjectId
)

// create a new project assessment
selfAssessmentRouter.post(
  "/",
  validator(selfAssessmentValidator.createSelfAssessment),
  selfAssessmentController.createNewSelfAssessment
)
