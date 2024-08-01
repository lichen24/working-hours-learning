import { Prisma } from "@prisma/client"
import { StatusCodes } from "http-status-codes"
import { client } from "../../db/prisma"
import { RequestError } from "../../utils/errors"

// Function to get all study tracks
const getAll = async () => {
  const studyTracks = await client.studyTrack.findMany()

  if (!studyTracks.length) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Study tracks not found!")
  }
  return studyTracks
}

// Function to create a new study track
const create = async (input: Prisma.StudyTrackUncheckedCreateInput) => {
  const existingStudyTrack = await client.studyTrack.findUnique({
    where: { name: input.name },
  })

  if (existingStudyTrack) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "Study track already exists!"
    )
  }

  await client.studyTrack.create({
    data: input,
  })
}

export const studyTrackService = {
  create,
  getAll,
}
