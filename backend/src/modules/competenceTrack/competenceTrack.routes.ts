import express from "express"
import { competenceTrackController } from "./competenceTrack.controller"

export const competenceTrackRouter = express.Router()

competenceTrackRouter.get("/", competenceTrackController.getCompetenceTracks)

competenceTrackRouter.post(
  "/",
  competenceTrackController.createNewCompetenceTrack
)
