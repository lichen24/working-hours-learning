import express from "express"
import { authMiddleware } from "../../middleware/auth"
import { permissionMiddleware } from "../../middleware/permission"
import { validator } from "../../middleware/validator"
import { competenceTrackController } from "./competence-track.controller"
import { competenceTrackValidator } from "./competence-track.validator"

export const competenceTrackRouter = express.Router()

// Fetch all competence tracks
competenceTrackRouter.get("/", competenceTrackController.getAllCompetenceTracks)

// Fetch a competence track by ID
competenceTrackRouter.get(
  "/:competenceTrackId",
  validator(competenceTrackValidator.getCompetenceTrackValidator),
  competenceTrackController.getCompetenceTrackById
)

// Create a competence track
competenceTrackRouter.post(
  "/",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(competenceTrackValidator.createCompetenceTrackValidator),
  competenceTrackController.createNewCompetenceTrack
)

// Update a competence track by ID
competenceTrackRouter.put(
  "/:competenceTrackId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(competenceTrackValidator.updateCompetenceTrackValidator),
  competenceTrackController.updateCompetenceTrackById
)

// Delete a competence track by ID
competenceTrackRouter.delete(
  "/:competenceTrackId",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(competenceTrackValidator.getCompetenceTrackValidator),
  competenceTrackController.deleteCompetenceTrackById
)
