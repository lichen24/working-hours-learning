import express from 'express'
import { authMiddleware } from '../../middleware/auth'
import { permissionMiddleware } from '../../middleware/permission'
import { validator } from '../../middleware/validator'
import { competenceTrackController } from './competence-track.controller'
import { competenceTrackValidator } from './competence-track.validator'

export const competenceTrackRouter = express.Router()

// Get all competence tracks
competenceTrackRouter.get('/', competenceTrackController.getAllCompetenceTracks)

//Get competence track by its ID
competenceTrackRouter.get(
  '/:competenceTrackId',
  validator(competenceTrackValidator.getCompetenceTrackValidator),
  competenceTrackController.getCompetenceTrackById
)

// Create a new competence track
competenceTrackRouter.post(
  '/',
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(competenceTrackValidator.createCompetenceTrackValidator),
  competenceTrackController.createNewCompetenceTrack
)

//Update existing competence track by its ID
competenceTrackRouter.put(
  '/:competenceTrackId',
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(competenceTrackValidator.updateCompetenceTrackValidator),
  competenceTrackController.updateCompetenceTrack
)

// Delete an existing competence track by its ID
competenceTrackRouter.delete(
  '/:competenceTrackId',
  authMiddleware.verifyOrThrow,
  permissionMiddleware.isAdmin,
  validator(competenceTrackValidator.getCompetenceTrackValidator),
  competenceTrackController.deleteCompetenceTrack
)
