import { Prisma } from "@prisma/client"
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library"
import { StatusCodes } from "http-status-codes"
import { client } from "../../db/prisma"
import { RequestError } from "../../utils/errors"

const getAll = async () => {
  const competenceTracks = await client.competenceTrack.findMany()

  return competenceTracks
}

const getById = async (unique: Prisma.CompetenceTrackWhereUniqueInput) => {
  const competenceTrack = await client.competenceTrack.findUniqueOrThrow({
    where: unique,
  })

  return competenceTrack
}

const create = async (input: Prisma.CompetenceTrackCreateInput) => {
  const existingCompetenceTrack = await client.competenceTrack.findMany({
    where: { fullName: input.fullName, shortName: input.shortName },
  })

  if (existingCompetenceTrack) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "Competence track name already in use"
    )
  }

  await client.competenceTrack.create({
    data: input,
  })
}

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
          "Competence track name already in use"
        )
      }

      if (error.code == "P2025") {
        throw new RequestError(
          StatusCodes.NOT_FOUND,
          "Competence track not found"
        )
      }
    }
    throw error
  }
}

const deleteById = async (
  unique: Prisma.CompetenceTrackWhereUniqueInput,
  studentProfile: Prisma.StudentProfileWhereInput
) => {
  const existingCompetenceTrack = await client.competenceTrack.findUnique({
    where: unique,
  })

  if (!existingCompetenceTrack) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Competence track not found")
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
