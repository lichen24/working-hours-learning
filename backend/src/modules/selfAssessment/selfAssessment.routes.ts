import express from "express"
import validator from "../../middleware/validator"

import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"
import { selfAssessmentController } from "./selfAssessment.controller"
import { selfAssessmentValidator } from "./selfAssessment.validator"

export const selfAssessmentRouter = express.Router()

selfAssessmentRouter.get(
  "/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  selfAssessmentController.getAllSelfAssessments
)

selfAssessmentRouter.get(
  "/:id",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  selfAssessmentController.getSelfAssessmentById
)

selfAssessmentRouter.get(
  "/user/:id",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  selfAssessmentController.getSelfAssessmentsByUserId
)

selfAssessmentRouter.get(
  "/course/:id",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  selfAssessmentController.getSelfAssessmentsByCourseId
)

selfAssessmentRouter.get(
  "/course/:id/grades-average",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  selfAssessmentController.calculateUsersGradesAverageOnCourseByCourseId
)

selfAssessmentRouter.get(
  "/project/:id",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  selfAssessmentController.getSelfAssessmentsByProjectId
)

selfAssessmentRouter.post(
  "/",
  validator(selfAssessmentValidator.createSelfAssessment),
  selfAssessmentController.createNewSelfAssessment
)
