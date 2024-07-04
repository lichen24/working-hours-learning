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
  validator(competenceTrackValidator.createCompetenceTrackValidation),
  competenceTrackController.createNewCompetenceTrack
)

//Update existing competence track by it's ID
competenceTrackRouter.put(
  "/:id",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  validator(competenceTrackValidator.updateCompetenceTrackValidation),
  competenceTrackController.updateCompetenceTrack
)

//Delete competence track by it's ID
competenceTrackRouter.delete(
  "/:id",
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isTeacher,
  validator(competenceTrackValidator.getCompetenceTrackValidation),
  competenceTrackController.deleteCompetenceTrack
)

// Get all competence tracks
competenceTrackRouter.get("/", competenceTrackController.getAllCompetenceTracks)

//Get competence track by it's ID
competenceTrackRouter.get(
  "/:id",
  validator(competenceTrackValidator.getCompetenceTrackValidation),
  competenceTrackController.getCompetenceTrackById
)
