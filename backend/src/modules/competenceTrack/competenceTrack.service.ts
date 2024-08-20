import { Prisma } from "@prisma/client"
import { StatusCodes } from "http-status-codes"
import { client } from "../../db/prisma"
import { RequestError } from "../../utils/errors"
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library"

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
    throw new RequestError(StatusCodes.NOT_FOUND, "Competence track not found!")
  }

  return competenceTrack
}

// Function to create a new competence track
const create = async (input: Prisma.CompetenceTrackCreateInput) => {
  const existingCompetenceTrack = await client.competenceTrack.findMany({
    where: { fullName: input.fullName, shortName: input.shortName },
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

// Function to update the names of a competence track as admin by it's ID
const update = async (
  unique: Prisma.CompetenceTrackWhereUniqueInput,
  input: Prisma.CompetenceTrackUpdateInput
) => {
  try {
    await client.competenceTrack.update({
      where: unique,
      data: input,
    })
  } catch (error) {
    if (error instanceof PrismaClientKnownRequestError) {
      if (error.code == "P2002") {
        throw new RequestError(
          StatusCodes.BAD_REQUEST,
          "Competence track name already exists!"
        )
      }

      if (error.code == "P2025") {
        throw new RequestError(
          StatusCodes.NOT_FOUND,
          "Competence track does not exist!"
        )
      }

      throw new RequestError(StatusCodes.INTERNAL_SERVER_ERROR, "Unknown error")
    }
  }
}

// Delete an existing competence track as admin by its ID
const deleteById = async (
  unique: Prisma.CompetenceTrackWhereUniqueInput,
  studentProfile: Prisma.StudentProfileWhereInput
) => {
  const existingCompetenceTrack = await client.competenceTrack.findUnique({
    where: unique,
  })

  if (!existingCompetenceTrack) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Competence track not found!")
  }

  await client.studentProfile.updateMany({
    where: studentProfile,
    data: { competenceTrackId: null },
  })

  await client.competenceTrack.delete({
    where: unique,
  })
}

export const competenceTrackService = {
  create,
  update,
  getAll,
  getById,
  deleteById,
}
