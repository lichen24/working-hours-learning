import express from "express"
import validator from "../../middleware/validator"

import { createPeerAssessment } from "./peerAssessment.validator"
import { peerAssessmentController } from "./peerAssessment.controller"

export const peerAssessmentRouter = express.Router()

peerAssessmentRouter.get("/", (_, res) => {
  peerAssessmentController.getAllPeerAssessments(res)
})

peerAssessmentRouter.get("/:id", (req, res) => {
  peerAssessmentController.getPeerAssessmentById(req, res)
})

peerAssessmentRouter.get("/assesser/:id", (req, res) => {
  peerAssessmentController.getPeerAssessmentsByAssesserId(req, res)
})

peerAssessmentRouter.get("/assessed/:id", (req, res) => {
  peerAssessmentController.getPeerAssessmentsByAssessedId(req, res)
})

peerAssessmentRouter.get("/course/:id/grades-average", (req, res) => {
  peerAssessmentController.calculateUsersGradesAverageOnCourseByCourseId(
    req,
    res
  )
})

peerAssessmentRouter.post("/", validator(createPeerAssessment), (req, res) => {
  peerAssessmentController.createNewPeerAssessment(req, res)
})
