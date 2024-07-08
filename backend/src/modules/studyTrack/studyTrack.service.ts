import { Prisma } from "@prisma/client"
import client from "../../db/prisma"
import { RequestError } from "../../utils/errors"
import { StatusCodes } from "http-status-codes"

/**
 * Function to create a new study track
 *
 * @param input - Name of the study track
 */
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

const getAll = async () => {
  return await client.studyTrack.findMany()
}

export const studyTrackService = {
  create,
  getAll,
}
