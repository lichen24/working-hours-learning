import express from "express"
import { studyTrackController } from "./studyTrack.controller"

export const studyTrackRouter = express.Router()

studyTrackRouter.get("/", studyTrackController.getStudyTracks)
studyTrackRouter.post("/", studyTrackController.createNewStudyTrack)
