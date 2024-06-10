import { Request, Response } from "express"
import { z } from "zod"

import { StatusCodes } from "http-status-codes"
import { studyTrackService } from "./studyTrack.service"
import { studyTrackValidator } from "./studyTrack.validator"

const getStudyTracks = async (req: Request, res: Response) => {
  const response = await studyTrackService.getAll()
  res.json(response)
}

const createNewStudyTrack = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof studyTrackValidator.createStudyTrack
  >["body"]

  await studyTrackService.create(body)
  res.sendStatus(StatusCodes.CREATED)
}

export const studyTrackController = {
  getStudyTracks,
  createNewStudyTrack,
}
