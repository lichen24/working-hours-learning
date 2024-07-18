import express from "express"
import { competenceTrackController } from "./competenceTrack.controller"
import validator from "../../middleware/validator"
import { competenceTrackValidator } from "./competenceTrack.validator"
import { permissionMiddleware } from "../../middleware/permission"
import { authMiddleware } from "../../middleware/auth"

export const competenceTrackRouter = express.Router()

// Get all competence tracks
competenceTrackRouter.get("/", competenceTrackController.getAllCompetenceTracks)

//Get competence track by it's ID
competenceTrackRouter.get(
  "/:competencetrackid",
  validator(competenceTrackValidator.getCompetenceTrackValidator),
  competenceTrackController.getCompetenceTrackById
)

// Create a new competence track
competenceTrackRouter.post(
  "/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(competenceTrackValidator.createCompetenceTrackValidator),
  competenceTrackController.createNewCompetenceTrack
)

//Update existing competence track by it's ID
competenceTrackRouter.put(
  "/:competencetrackid",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  validator(competenceTrackValidator.updateCompetenceTrackValidator),
  competenceTrackController.updateCompetenceTrack
)
