import express from "express"
import { competenceTrackController } from "./competenceTrack.controller"

export const competenceTrackRouter = express.Router()

// Get all competence tracks
competenceTrackRouter.get("/", competenceTrackController.getCompetenceTracks)

// Create a new competence track
competenceTrackRouter.post(
  "/",
  competenceTrackController.createNewCompetenceTrack
)

// TODO: Add PUT, DELETE and GET BY ID
