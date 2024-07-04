import { Prisma } from "@prisma/client"
import client from "../../db/prisma"
import { RequestError } from "../../utils/errors"
import { StatusCodes } from "http-status-codes"

/**
 * Function to create a new peer assessment
 *
 * @param input - All data from peer assessment, including assesser's ID
 * TODO: need to add check that the assessed is in the same project phase
 * TODO: need to add check that the student is on the project that is in URL
 */
const create = async (input: Prisma.PeerAssessmentUncheckedCreateInput) => {
  if (input.assesserId === input.assessedId) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "You cannot peer assess yourself!"
    )
  }

  const existingPeerAssessment = await client.peerAssessment.findMany({
    where: { assessedId: input.assessedId, assesserId: input.assesserId },
  })

  if (existingPeerAssessment.length > 0) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "You have already assessed this person!"
    )
  }

  await client.peerAssessment.create({
    data: input,
  })
}

const getAll = async () => {
  return await client.peerAssessment.findMany()
}

const get = async (unique: Prisma.PeerAssessmentWhereUniqueInput) => {
  return await client.peerAssessment.findUnique({
    where: unique,
  })
}

const getByAssesserId = async (assesserId: string) => {
  return await client.peerAssessment.findMany({
    where: { assesserId },
  })
}

const getByAssessedId = async (assessedId: string) => {
  return await client.peerAssessment.findMany({
    where: { assessedId },
  })
}

const getByCourseId = async (courseId: string) => {
  return await client.peerAssessment.findMany({
    where: { courseId },
  })
}

export const peerAssessmentService = {
  create,
  getAll,
  get,
  getByAssesserId,
  getByAssessedId,
  getByCourseId,
}
