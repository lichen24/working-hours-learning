import { Prisma } from "@prisma/client"
import { StatusCodes } from "http-status-codes"
import { client } from "../../db/prisma"
import { RequestError } from "../../utils/errors"

// Function to get all competence tracks
const getAll = async () => {
  const competenceTracks = await client.competenceTrack.findMany()

  if (!competenceTracks.length) {
    throw new RequestError(StatusCodes.NOT_FOUND, "No competence tracks found!")
  }

  return competenceTracks
}

// Function to get competence track by it's ID
const getById = async (unique: Prisma.CompetenceTrackWhereUniqueInput) => {
  const competenceTrack = await client.competenceTrack.findUnique({
    where: unique,
  })

  if (!competenceTrack) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "Competence track with that ID not found!"
    )
  }

  return competenceTrack
}

// Function to create a new competence track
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

// Function to update the name of a competence track as admin by it's ID
const update = async (
  unique: Prisma.CompetenceTrackWhereUniqueInput,
  input: Prisma.CompetenceTrackUpdateInput
) => {
  const competenceTrack = await client.competenceTrack.findUnique({
    where: unique,
  })

  if (!competenceTrack) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "Competence track with that ID does not exist!"
    )
  }

  await client.competenceTrack.update({
    where: unique,
    data: input,
  })
}

export const competenceTrackService = {
  create,
  update,
  getAll,
  getById,
}
