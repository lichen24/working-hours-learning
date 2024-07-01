import { Request, Response } from "express"
import { z } from "zod"
import { StatusCodes } from "http-status-codes"
import { competenceTrackService } from "./competenceTrack.service"
import { competenceTrackValidator } from "./competenceTrack.validator"

/**
 * Function to create a new competence track
 * Body includes the name of the competence track
 *
 * Responds with CREATED(201)
 */
const createNewCompetenceTrack = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof competenceTrackValidator.createCompetenceTrackValidation
  >["body"]

  await competenceTrackService.create(body)
  res.sendStatus(StatusCodes.CREATED)
}

/**
 * Function to update competence track's name as admin by it's ID
 *
 * Responds with status OK(200)
 */
const updateCompetenceTrack = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof competenceTrackValidator.updateCompetenceTrackValidation
  >["body"]

  const { id } = req.params as z.infer<
    typeof competenceTrackValidator.updateCompetenceTrackValidation
  >["params"]

  await competenceTrackService.update({ id }, body)
  res.sendStatus(StatusCodes.OK)
}

/**
 * Function to delete competence track by it's ID
 *
 * Responds with OK(200)
 */
const deleteCompetenceTrack = async (req: Request, res: Response) => {
  const { id } = req.params as z.infer<
    typeof competenceTrackValidator.getCompetenceTrackValidation
  >["params"]

  await competenceTrackService.deleteCompetenceTrack({ id })
  res.sendStatus(StatusCodes.OK)
}

/**
 * Function to get all competence tracks
 *
 * Responds with OK(200) and a json which is an array of competence track objects
 */
const getAllCompetenceTracks = async (req: Request, res: Response) => {
  const competenceTracks = await competenceTrackService.getAll()
  res.status(StatusCodes.OK).json(competenceTracks)
}

/**
 * Function to get competence track by it's ID
 * Takes ID from URL parameters
 *
 * Responds with OK(200) and a json object of the competence track
 */
const getCompetenceTrackById = async (req: Request, res: Response) => {
  const { id } = req.params as z.infer<
    typeof competenceTrackValidator.getCompetenceTrackValidation
  >["params"]

  const competenceTrack = await competenceTrackService.getById({ id })
  res.status(StatusCodes.OK).json(competenceTrack)
}

export const competenceTrackController = {
  createNewCompetenceTrack,
  updateCompetenceTrack,
  deleteCompetenceTrack,
  getAllCompetenceTracks,
  getCompetenceTrackById,
}
