import { Request, Response } from 'express'
import { StatusCodes } from 'http-status-codes'
import { z } from 'zod'
import { competenceTrackService } from './competence-track.service'
import { competenceTrackValidator } from './competence-track.validator'

// Function to get all competence tracks
const getAllCompetenceTracks = async (req: Request, res: Response) => {
  const competenceTracks = await competenceTrackService.getAll()
  res.status(StatusCodes.OK).json(competenceTracks)
}

// Function to get competence track by it's ID
const getCompetenceTrackById = async (req: Request, res: Response) => {
  const { competenceTrackId } = req.params as z.infer<
    typeof competenceTrackValidator.getCompetenceTrackValidator
  >['params']

  const competenceTrack = await competenceTrackService.getById({
    id: competenceTrackId,
  })
  res.status(StatusCodes.OK).json(competenceTrack)
}

// Function to create a new competence track
const createNewCompetenceTrack = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof competenceTrackValidator.createCompetenceTrackValidator
  >['body']

  await competenceTrackService.create(body)
  res.sendStatus(StatusCodes.CREATED)
}

// Function to update competence track's name as admin by it's ID
const updateCompetenceTrack = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof competenceTrackValidator.updateCompetenceTrackValidator
  >['body']

  const { competenceTrackId } = req.params as z.infer<
    typeof competenceTrackValidator.updateCompetenceTrackValidator
  >['params']

  await competenceTrackService.update({ id: competenceTrackId }, body)
  res.sendStatus(StatusCodes.OK)
}

// Function to delete an existing competence track as admin by its ID
const deleteCompetenceTrack = async (req: Request, res: Response) => {
  const { competenceTrackId } = req.params as z.infer<
    typeof competenceTrackValidator.getCompetenceTrackValidator
  >['params']

  await competenceTrackService.deleteById(
    { id: competenceTrackId },
    { competenceTrackId }
  )
  res.sendStatus(StatusCodes.OK)
}

export const competenceTrackController = {
  getAllCompetenceTracks,
  getCompetenceTrackById,
  createNewCompetenceTrack,
  updateCompetenceTrack,
  deleteCompetenceTrack,
}
