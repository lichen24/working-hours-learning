import express from "express"
import { studyTrackController } from "./studyTrack.controller"

export const studyTrackRouter = express.Router()

// Create a new study track
studyTrackRouter.post("/", studyTrackController.createNewStudyTrack)

// Get all study tracks
studyTrackRouter.get("/", studyTrackController.getStudyTracks)
