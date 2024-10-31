import express from "express"
import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"
import validator from "../../middleware/validator"
import { studyTrackController } from "./study-track.controller"
import { studyTrackValidator } from "./study-track.validator"

export const studyTrackRouter = express.Router()

// Get all study tracks
studyTrackRouter.get("/", studyTrackController.getStudyTracks)

// Get a study track by ID
studyTrackRouter.get(
  "/:studyTrackId",
  authMiddleware.verifyOrThrow,
  validator(studyTrackValidator.getStudyTrackByIdValidator),
  studyTrackController.getStudyTrackById
)

// Create a new study track
studyTrackRouter.post(
  "/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(studyTrackValidator.createStudyTrackValidator),
  studyTrackController.createNewStudyTrack
)

// Delete an existing study track

studyTrackRouter.delete(
  "/:studyTrackId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(studyTrackValidator.getStudyTrackByIdValidator),
  studyTrackController.deleteStudyTrack
)
