import { Prisma } from '@prisma/client'
import { StatusCodes } from 'http-status-codes'
import { client } from '../../db/prisma'
import { RequestError } from '../../utils/errors'

// Function to get all study tracks
const getAll = async () => {
  const studyTracks = await client.studyTrack.findMany()

  if (!studyTracks.length) {
    throw new RequestError(StatusCodes.NOT_FOUND, 'Study tracks not found!')
  }
  return studyTracks
}

// Function to get a single study track by ID
const getStudyTrackById = async (unique: Prisma.StudyTrackWhereUniqueInput) => {
  const studyTrack = await client.studyTrack.findUnique({
    where: unique,
  })

  if (!studyTrack) {
    throw new RequestError(StatusCodes.NOT_FOUND, 'Study track not found!')
  }
  return studyTrack
}

// Function to create a new study track
const create = async (input: Prisma.StudyTrackUncheckedCreateInput) => {
  const existingStudyTrack = await client.studyTrack.findUnique({
    where: { fullName: input.fullName, shortName: input.shortName },
  })

  if (existingStudyTrack) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      'Study track already exists!'
    )
  }

  await client.studyTrack.create({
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
    throw new RequestError(StatusCodes.NOT_FOUND, 'Study track not found!')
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
  deleteById,
}
