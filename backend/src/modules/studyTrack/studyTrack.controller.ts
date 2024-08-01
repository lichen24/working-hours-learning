import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { z } from "zod"
import { studyTrackService } from "./studyTrack.service"
import { studyTrackValidator } from "./studyTrack.validator"

// Function to get all study tracks
const getStudyTracks = async (req: Request, res: Response) => {
  const studyTracks = await studyTrackService.getAll()
  res.status(StatusCodes.OK).json(studyTracks)
}

// Function to create a new study track
const createNewStudyTrack = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof studyTrackValidator.createStudyTrackValidator
  >["body"]

  await studyTrackService.create(body)
  res.sendStatus(StatusCodes.CREATED)
}

export const studyTrackController = {
  createNewStudyTrack,
  getStudyTracks,
}
