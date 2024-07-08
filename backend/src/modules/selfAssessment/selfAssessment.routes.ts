import express from "express"
import validator from "../../middleware/validator"
import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"
import { selfAssessmentController } from "./selfAssessment.controller"
import { selfAssessmentValidator } from "./selfAssessment.validator"

export const selfAssessmentRouter = express.Router()

// Create a new self assessment
selfAssessmentRouter.post(
  "/:projectId",
  validator(selfAssessmentValidator.createSelfAssessment),
  selfAssessmentController.createNewSelfAssessment
)

// Get all self assessments
selfAssessmentRouter.get(
  "/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  selfAssessmentController.getAllSelfAssessments
)

// Get self assessment by ID
selfAssessmentRouter.get(
  "/:id",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  selfAssessmentController.getSelfAssessmentById
)

// Get all self assessments by user's ID
selfAssessmentRouter.get(
  "/user/:id",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  selfAssessmentController.getSelfAssessmentsByUserId
)

// Get all self assessments by course's ID
selfAssessmentRouter.get(
  "/course/:id",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  selfAssessmentController.getSelfAssessmentsByCourseId
)

// Get self assessment by project's ID
selfAssessmentRouter.get(
  "/project/:id",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  selfAssessmentController.getSelfAssessmentsByProjectId
)

// Get the average self assessment grades by course's ID
selfAssessmentRouter.get(
  "/course/:id/grades-average",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  selfAssessmentController.calculateUsersGradesAverageOnCourseByCourseId
)
