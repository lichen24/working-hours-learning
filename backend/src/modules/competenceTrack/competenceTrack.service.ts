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
 * Function to update the name of a competence track as admin by it's ID
 *
 * @param unique - Competence track's ID
 * @param data - Updated name of the competence track
 */
const update = async (
  unique: Prisma.CompetenceTrackWhereUniqueInput["id"],
  data: Prisma.CompetenceTrackUpdateInput
) => {
  const competenceTrack = await client.competenceTrack.findUnique({
    where: { id: unique },
  })

  if (!competenceTrack) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "Competence track with that ID not found!"
    )
  }

  await client.competenceTrack.update({
    where: { id: unique },
    data,
  })
}

const deleteCompetenceTrack = async (
  unique: Prisma.CompetenceTrackWhereUniqueInput["id"]
) => {
  const competenceTrack = await client.competenceTrack.findUnique({
    where: { id: unique },
  })

  if (!competenceTrack) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "Competence track with that ID not found!"
    )
  }

  await client.competenceTrack.delete({
    where: { id: unique },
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

/**
 * Function to get competence track by it's ID
 * 
 * @param unique - ID of the competence track
 * @returns - Competence track object
 */
const getById = async (
  unique: Prisma.CompetenceTrackWhereUniqueInput["id"]
) => {
  const competenceTrack = await client.competenceTrack.findUnique({
    where: { id: unique },
  })

  if (!competenceTrack) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "Competence track with that ID not found!"
    )
  }

  return competenceTrack
}

export const competenceTrackService = {
  create,
  update,
  deleteCompetenceTrack,
  getAll,
  getById,
}
