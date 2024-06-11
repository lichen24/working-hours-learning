import { Request, Response } from "express"
import { z } from "zod"

import { StatusCodes } from "http-status-codes"
import { competenceTrackService } from "./competenceTrack.service"
import { competenceTrackValidator } from "./competenceTrack.validator"

const getCompetenceTracks = async (req: Request, res: Response) => {
  const response = await competenceTrackService.getAll()
  res.json(response)
}

const createNewCompetenceTrack = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof competenceTrackValidator.createCompetenceTrack
  >["body"]

  await competenceTrackService.create(body)
  res.sendStatus(StatusCodes.CREATED)
}

export const competenceTrackController = {
  getCompetenceTracks,
  createNewCompetenceTrack,
}
