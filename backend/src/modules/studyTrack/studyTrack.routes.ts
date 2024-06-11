import express from "express"
import { studyTrackController } from "./studyTrack.controller"

export const studyTrackRouter = express.Router()

// Get study tracks
studyTrackRouter.get("/", studyTrackController.getStudyTracks)

// Create a new study track
studyTrackRouter.post("/", studyTrackController.createNewStudyTrack)
