import express from "express"
import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"
import { validator } from "../../middleware/validator"
import { studyTrackController } from "./study-track.controller"
import { studyTrackValidator } from "./study-track.validator"

export const studyTrackRouter = express.Router()

// Fetch all study tracks
studyTrackRouter.get("/", studyTrackController.getStudyTracks)

// Fetch a study track by ID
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
  permissionMiddleware.isTeacher,
  validator(studyTrackValidator.createStudyTrackValidator),
  studyTrackController.createNewStudyTrack
)

// Delete a study track by its ID
studyTrackRouter.delete(
  "/:studyTrackId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  validator(studyTrackValidator.getStudyTrackByIdValidator),
  studyTrackController.deleteStudyTrackById
)
