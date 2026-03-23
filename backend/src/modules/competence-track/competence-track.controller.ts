import type { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import type { z } from "zod"
import { competenceTrackService } from "./competence-track.service"
import type { competenceTrackValidator } from "./competence-track.validator"

const getAllCompetenceTracks = async (_: Request, res: Response) => {
  const competenceTracks = await competenceTrackService.getAll()
  res.status(StatusCodes.OK).json(competenceTracks)
}

const getCompetenceTrackById = async (req: Request, res: Response) => {
  const { competenceTrackId } = req.params as z.infer<
    typeof competenceTrackValidator.getCompetenceTrackValidator
  >["params"]

  const competenceTrack = await competenceTrackService.getById({
    id: competenceTrackId,
  })

  res.status(StatusCodes.OK).json(competenceTrack)
}

const createNewCompetenceTrack = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof competenceTrackValidator.createCompetenceTrackValidator
  >["body"]

  await competenceTrackService.createCompetenceTrack(body)

  res.sendStatus(StatusCodes.CREATED)
}

const updateCompetenceTrackById = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof competenceTrackValidator.updateCompetenceTrackValidator
  >["body"]

  const { competenceTrackId } = req.params as z.infer<
    typeof competenceTrackValidator.updateCompetenceTrackValidator
  >["params"]

  await competenceTrackService.updateCompetenceTrackById(
    { id: competenceTrackId },
    body
  )

  res.sendStatus(StatusCodes.NO_CONTENT)
}

const deleteCompetenceTrackById = async (req: Request, res: Response) => {
  const { competenceTrackId } = req.params as z.infer<
    typeof competenceTrackValidator.getCompetenceTrackValidator
  >["params"]

  await competenceTrackService.deleteById(
    { id: competenceTrackId },
    { competenceTrackId }
  )

  res.sendStatus(StatusCodes.NO_CONTENT)
}

export const competenceTrackController = {
  getAllCompetenceTracks,
  getCompetenceTrackById,
  createNewCompetenceTrack,
  updateCompetenceTrackById,
  deleteCompetenceTrackById,
}
