import { z } from "zod"
import { Request, Response } from "express"

import { competenceTrackSevice } from "./competenceTrack.service"
import { createCompetenceTrack } from "./competenceTrack.validator"

const getCompetenceTracks = async (res: Response) => {
  try {
    const response = await competenceTrackSevice.getAll()

    if (!response.length) {
      return res.status(404).send("No competence track records were found.")
    }

    res.json(response)
  } catch {
    res.status(500).send("Oops! Something went wrong.")
  }
}

const createNewCompetenceTrack = async (req: Request, res: Response) => {
  try {
    const body = req.body as z.infer<typeof createCompetenceTrack>["body"]

    await competenceTrackSevice.create(body)
    res.status(201).send("Successfully created new competence track")
  } catch {
    res.status(500).send("Oops! Something went wrong.")
  }
}

export const competenceTrackController = {
  getCompetenceTracks,
  createNewCompetenceTrack,
}
