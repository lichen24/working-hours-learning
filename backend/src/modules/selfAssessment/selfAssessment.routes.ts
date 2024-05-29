import express from "express"
import validator from "../../middleware/validator"

import { createSelfAssessment } from "./selfAssessment.validator"
import { selfAssessmentController } from "./selfAssessment.controller"
import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"

export const selfAssessmentRouter = express.Router()

selfAssessmentRouter.get(
  "/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isSuperAdmin,
  (_, res) => {
    selfAssessmentController.getAllSelfAssessments(res)
  }
)

selfAssessmentRouter.get(
  "/:id",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isSuperAdmin,
  (req, res) => {
    selfAssessmentController.getSelfAssessmentById(req, res)
  }
)

selfAssessmentRouter.get(
  "/user/:id",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isSuperAdmin,
  (req, res) => {
    selfAssessmentController.getSelfAssessmentsByUserId(req, res)
  }
)

selfAssessmentRouter.get(
  "/course/:id",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isSuperAdmin,
  (req, res) => {
    selfAssessmentController.getSelfAssessmentsByCourseId(req, res)
  }
)

selfAssessmentRouter.get(
  "/course/:id/grades-average",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isSuperAdmin,
  (req, res) => {
    selfAssessmentController.calculateUsersGradesAverageOnCourseByCourseId(
      req,
      res
    )
  }
)

selfAssessmentRouter.get(
  "/project/:id",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isSuperAdmin,
  (req, res) => {
    selfAssessmentController.getSelfAssessmentsByProjectId(req, res)
  }
)

selfAssessmentRouter.post("/", validator(createSelfAssessment), (req, res) => {
  selfAssessmentController.createNewSelfAssessment(req, res)
})
