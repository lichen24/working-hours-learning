import { validator } from '@/middleware/validator'
import express from 'express'
import { authMiddleware } from '../../middleware/auth'
import { permissionMiddleware } from '../../middleware/permission'
import { selfAssessmentController } from './self-assessment.controller'
import { selfAssessmentValidator } from './self-assessment.validator'

export const selfAssessmentRouter = express.Router()

// Get all self assessments
selfAssessmentRouter.get(
  '/',
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  selfAssessmentController.getAllSelfAssessments
)

// Get self assessment by ID
selfAssessmentRouter.get(
  '/:selfAssessmentId',
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  validator(selfAssessmentValidator.getSelfAssessmentValidator),
  selfAssessmentController.getSelfAssessmentById
)

// Get all self assessments by user's ID
selfAssessmentRouter.get(
  '/user/:userId',
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  validator(selfAssessmentValidator.getSelfAssessmentByUserIdValidator),
  selfAssessmentController.getSelfAssessmentsByUserId
)

// Get all self assessments by course's ID
selfAssessmentRouter.get(
  '/course/:courseId',
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  validator(selfAssessmentValidator.getSelfAssessmentByCourseIdValidator),
  selfAssessmentController.getSelfAssessmentsByCourseId
)

// Get self assessment by project's ID
selfAssessmentRouter.get(
  '/project/:projectId',
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  validator(selfAssessmentValidator.getSelfAssessmentByProjectIdValidator),
  selfAssessmentController.getSelfAssessmentsByProjectId
)

// Get the average self assessment grades by course's ID
selfAssessmentRouter.get(
  '/course/:courseId/grades-average',
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  validator(selfAssessmentValidator.getSelfAssessmentByCourseIdValidator),
  selfAssessmentController.calculateUsersGradesAverageOnCourseByCourseId
)

// Create a new self assessment
selfAssessmentRouter.post(
  '/:projectId',
  authMiddleware.verifyOrThrow,
  validator(selfAssessmentValidator.createSelfAssessmentValidator),
  selfAssessmentController.createNewSelfAssessment
)
