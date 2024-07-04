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

/**
 * Function to get all peer assessments
 *
 * @returns - An array of peer assessment objects
 */
const getAll = async () => {
  const peerAssessments = await client.peerAssessment.findMany()

  if (!peerAssessments.length) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Peer assessments not found!")
  }
  return peerAssessments
}

/**
 * Function to get peer assessment by it's ID
 *
 * @param unique - peer assessment's ID
 * @returns - a peer assessment's object
 */
const getById = async (unique: Prisma.PeerAssessmentWhereUniqueInput) => {
  const peerAssessment = await client.peerAssessment.findUnique({
    where: unique,
  })

  if (!peerAssessment) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "Peer assessments not found with this ID!"
    )
  }
  return peerAssessment
}

/**
 * Function to get by peer assessment by assesser's ID
 *
 * @param whereInput - assesser's ID
 * @returns - an array of peer assessment objects
 */
const getByAssesserId = async (whereInput: Prisma.PeerAssessmentWhereInput) => {
  const peerAssessments = await client.peerAssessment.findMany({
    where: whereInput,
  })

  if (!peerAssessments.length) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "Peer assessment's not found for this assesser!"
    )
  }
  return peerAssessments
}

/**
 * Function to get peer assessments by Assessee's ID
 *
 * @param whereInput - Assessee's ID
 * @returns - an array of peer assessment objects
 */
const getByAssessedId = async (whereInput: Prisma.PeerAssessmentWhereInput) => {
  const peerAssessments = await client.peerAssessment.findMany({
    where: whereInput,
  })

  if (!peerAssessments.length) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "Peer assessment's not found with this assessee's ID!"
    )
  }
  return peerAssessments
}

/**
 * Function to get peer assessments by course's ID
 * 
 * @param whereInput - course's ID
 * @returns - an array of peer assessment objects
 */
const getByCourseId = async (whereInput: Prisma.PeerAssessmentWhereInput) => {
  const peerAssessments = await client.peerAssessment.findMany({
    where: whereInput,
  })

  if (!peerAssessments.length) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "Peer assessment's for that course not found!"
    )
  }
  return peerAssessments
}

export const peerAssessmentService = {
  create,
  getAll,
  getById,
  getByAssesserId,
  getByAssessedId,
  getByCourseId,
}
