import express from "express"
import { competenceTrackController } from "./competenceTrack.controller"
import validator from "../../middleware/validator"
import { competenceTrackValidator } from "./competenceTrack.validator"
import { permissionMiddleware } from "../../middleware/permission"
import { authMiddleware } from "../../middleware/auth"

export const competenceTrackRouter = express.Router()

// Create a new competence track
competenceTrackRouter.post(
  "/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(competenceTrackValidator.createCompetenceTrack),
  competenceTrackController.createNewCompetenceTrack
)

// Get all competence tracks
competenceTrackRouter.get("/", competenceTrackController.getAllCompetenceTracks)

// TODO: Add PUT, DELETE and GET BY ID
