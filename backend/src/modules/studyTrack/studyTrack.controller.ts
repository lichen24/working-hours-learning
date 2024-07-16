import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { z } from "zod"
import { studyTrackService } from "./studyTrack.service"
import { studyTrackValidator } from "./studyTrack.validator"

/**
 * Function to create a new study track
 *
 * Responds with CREATED(201)
 */
const createNewStudyTrack = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof studyTrackValidator.createStudyTrackValidator
  >["body"]

  await studyTrackService.create(body)
  res.sendStatus(StatusCodes.CREATED)
}

/**
 * Function to get all study tracks
 *
 * Responds with OK(200) and a json which has an array of study track objects
 */
const getStudyTracks = async (req: Request, res: Response) => {
  const studyTracks = await studyTrackService.getAll()
  res.status(StatusCodes.OK).json(studyTracks)
}

export const studyTrackController = {
  createNewStudyTrack,
  getStudyTracks,
}
