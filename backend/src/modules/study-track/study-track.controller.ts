import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { z } from "zod"
import { studyTrackService } from "./study-track.service"
import { studyTrackValidator } from "./study-track.validator"

const getStudyTracks = async (_: Request, res: Response) => {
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

const createNewStudyTrack = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof studyTrackValidator.createStudyTrackValidator
  >["body"]

  await studyTrackService.create(body)

  res.sendStatus(StatusCodes.CREATED)
}

const deleteStudyTrackById = async (req: Request, res: Response) => {
  const { studyTrackId } = req.params as z.infer<
    typeof studyTrackValidator.getStudyTrackByIdValidator
  >["params"]

  await studyTrackService.deleteById({ id: studyTrackId }, { studyTrackId })

  res.sendStatus(StatusCodes.NO_CONTENT)
}

export const studyTrackController = {
  getStudyTracks,
  getStudyTrackById,
  createNewStudyTrack,
  deleteStudyTrackById,
}
