import express from "express"
import validator from "../../middleware/validator"

import { createPeerAssessment } from "./peerAssessment.validator"
import { peerAssessmentController } from "./peerAssessment.controller"
import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"

export const peerAssessmentRouter = express.Router()

peerAssessmentRouter.get(
  "/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isSuperAdmin,
  (_, res) => {
    peerAssessmentController.getAllPeerAssessments(res)
  }
)

peerAssessmentRouter.get(
  "/:id",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isSuperAdmin,
  (req, res) => {
    peerAssessmentController.getPeerAssessmentById(req, res)
  }
)

peerAssessmentRouter.get(
  "/assesser/:id",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isSuperAdmin,
  (req, res) => {
    peerAssessmentController.getPeerAssessmentsByAssesserId(req, res)
  }
)

peerAssessmentRouter.get(
  "/assessed/:id",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isSuperAdmin,
  (req, res) => {
    peerAssessmentController.getPeerAssessmentsByAssessedId(req, res)
  }
)

peerAssessmentRouter.get(
  "/course/:id/grades-average",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isSuperAdmin,
  (req, res) => {
    peerAssessmentController.calculateUsersGradesAverageOnCourseByCourseId(
      req,
      res
    )
  }
)

peerAssessmentRouter.post("/", validator(createPeerAssessment), (req, res) => {
  peerAssessmentController.createNewPeerAssessment(req, res)
})
