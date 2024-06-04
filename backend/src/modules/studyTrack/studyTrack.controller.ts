import { z } from "zod"
import { Request, Response } from "express"

import { studyTrackSevice } from "./studyTrack.service"
import { createStudyTrack } from "./studyTrack.validator"

const getStudyTracks = async (res: Response) => {
  const response = await studyTrackSevice.getAll()

  if (!response.length) {
    return res.status(404).send("No study track records were found.")
  }

  res.json(response)
}

const createNewStudyTrack = async (req: Request, res: Response) => {
  try {
    const body = req.body as z.infer<typeof createStudyTrack>["body"]

    await studyTrackSevice.create(body)
    res.status(201).send("Successfully created new study track")
  } catch {
    res.status(500).send("Oops! Something went wrong.")
  }
}

export const studyTrackController = {
  getStudyTracks,
  createNewStudyTrack,
}
