import express from "express"
import validator from "../../middleware/validator"

import { createSelfAssessment } from "./selfAssessment.validator"
import { selfAssessmentController } from "./selfAssessment.controller"

export const selfAssessmentRouter = express.Router()

selfAssessmentRouter.get("/", (_, res) => {
  selfAssessmentController.getAllSelfAssessments(res)
})

selfAssessmentRouter.get("/:id", (req, res) => {
  selfAssessmentController.getSelfAssessmentById(req, res)
})

selfAssessmentRouter.get("/user/:id", (req, res) => {
  selfAssessmentController.getSelfAssessmentsByUserId(req, res)
})

selfAssessmentRouter.get("/course/:id", (req, res) => {
  selfAssessmentController.getSelfAssessmentsByCourseId(req, res)
})

selfAssessmentRouter.get("/course/:id/grades-average", (req, res) => {
  selfAssessmentController.calculateUsersGradesAverageOnCourseByCourseId(
    req,
    res
  );
});

selfAssessmentRouter.get("/project/:id", (req, res) => {
  selfAssessmentController.getSelfAssessmentsByProjectId(req, res)
})

selfAssessmentRouter.post("/", validator(createSelfAssessment), (req, res) => {
  selfAssessmentController.createNewSelfAssessment(req, res)
})
