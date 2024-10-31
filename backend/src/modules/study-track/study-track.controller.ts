import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { z } from "zod"
import { studyTrackService } from "./study-track.service"
import { studyTrackValidator } from "./study-track.validator"

// Function to get all study tracks
const getStudyTracks = async (req: Request, res: Response) => {
  const studyTracks = await studyTrackService.getAll()
  res.status(StatusCodes.OK).json(studyTracks)
}

const getStudyTrackById = async (req: Request, res: Response) => {
  const { studyTrackId } = req.params as z.infer<
    typeof studyTrackValidator.getStudyTrackByIdValidator
  >["params"]

  const studyTrack = await studyTrackService.getStudyTrackById({
    id: studyTrackId,
  })

  res.status(StatusCodes.OK).json(studyTrack)
}

// Function to create a new study track
const createNewStudyTrack = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof studyTrackValidator.createStudyTrackValidator
  >["body"]

  await studyTrackService.create(body)
  res.sendStatus(StatusCodes.CREATED)
}

// Function to delete a study track
const deleteStudyTrack = async (req: Request, res: Response) => {
  const { studyTrackId } = req.params as z.infer<
    typeof studyTrackValidator.getStudyTrackByIdValidator
  >["params"]

  await studyTrackService.deleteById({ id: studyTrackId }, { studyTrackId })
  res.sendStatus(StatusCodes.OK)
}

export const studyTrackController = {
  getStudyTracks,
  getStudyTrackById,
  createNewStudyTrack,
  deleteStudyTrack,
}
