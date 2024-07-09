import express from "express"
import { studyTrackController } from "./studyTrack.controller"
import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"
import validator from "../../middleware/validator"
import { studyTrackValidator } from "./studyTrack.validator"

export const studyTrackRouter = express.Router()

// Create a new study track
studyTrackRouter.post(
  "/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  validator(studyTrackValidator.createStudyTrackValidator),
  studyTrackController.createNewStudyTrack
)

// Get all study tracks
studyTrackRouter.get("/", studyTrackController.getStudyTracks)
