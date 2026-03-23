import type { Prisma } from "@prisma/client"
import { StatusCodes } from "http-status-codes"
import { client } from "../../db/prisma"
import { RequestError } from "../../utils/errors"

const getAll = async () => {
  const studyTracks = await client.studyTrack.findMany()

  return studyTracks
}

const getStudyTrackById = async (unique: Prisma.StudyTrackWhereUniqueInput) => {
  const studyTrack = await client.studyTrack.findUniqueOrThrow({
    where: unique,
  })

  return studyTrack
}

const create = async (input: Prisma.StudyTrackUncheckedCreateInput) => {
  const existingStudyTrack = await client.studyTrack.findUnique({
    where: { fullName: input.fullName, shortName: input.shortName },
  })

  if (existingStudyTrack) {
    throw new RequestError(StatusCodes.CONFLICT, "Study track already exists")
  }

  await client.studyTrack.create({
    data: input,
  })
}

const updateStudyTrackById = async (
  unique: Prisma.StudyTrackWhereUniqueInput,
  input: Prisma.StudyTrackUpdateInput
) => {
  await client.studyTrack.update({
    where: unique,
    data: input,
  })
}

const deleteById = async (
  unique: Prisma.StudyTrackWhereUniqueInput,
  studentProfile: Prisma.StudentProfileWhereInput
) => {
  const existingStudyTrack = await client.studyTrack.findUnique({
    where: unique,
  })

  if (!existingStudyTrack) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Study track not found")
  }

  await client.studentProfile.updateMany({
    where: studentProfile,
    data: { studyTrackId: null },
  })

  await client.studyTrack.delete({
    where: unique,
  })
}

export const studyTrackService = {
  getAll,
  getStudyTrackById,
  create,
  updateStudyTrackById,
  deleteById,
}
