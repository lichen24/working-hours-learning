import { Prisma } from "@prisma/client"
import client from "../../db/prisma"
import { RequestError } from "../../utils/errors"
import { StatusCodes } from "http-status-codes"

/**
 * Function to create a new competence track
 * 
 * @param input - Name of the competence track
 */
const create = async (input: Prisma.CompetenceTrackCreateInput) => {
  const existingCompetenceTrack = await client.competenceTrack.findUnique({
    where: { name: input.name },
  })

  if (existingCompetenceTrack) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "Competence track with that name already exists!"
    )
  }

  await client.competenceTrack.create({
    data: input,
  })
}

/**
 * Function to get all competence tracks
 * 
 * @returns An array of competence track objects
 */
const getAll = async () => {
  const competenceTracks = await client.competenceTrack.findMany()

  if (!competenceTracks.length) {
    throw new RequestError(StatusCodes.NOT_FOUND, "No competence tracks found!")
  }

  return competenceTracks
}

export const competenceTrackService = {
  create,
  getAll,
}
