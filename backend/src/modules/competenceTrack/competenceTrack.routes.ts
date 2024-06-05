import express from "express"
import { competenceTrackController } from "./competenceTrack.controller"

export const competenceTrackRouter = express.Router()

competenceTrackRouter.get("/", (_, res) => {
  competenceTrackController.getCompetenceTracks(res)
})

competenceTrackRouter.post("/", (req, res) => {
  competenceTrackController.createNewCompetenceTrack(req, res)
})
