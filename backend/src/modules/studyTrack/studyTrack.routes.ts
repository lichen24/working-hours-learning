import express from "express"
import { studyTrackController } from "./studyTrack.controller"

export const studyTrackRouter = express.Router()

studyTrackRouter.get("/", (_, res) => {
  studyTrackController.getStudyTracks(res)
})

studyTrackRouter.post("/", (req, res) => {
  studyTrackController.createNewStudyTrack(req, res)
})
