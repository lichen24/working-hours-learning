import { Prisma } from "@prisma/client"
import { StatusCodes } from "http-status-codes"
import { client } from "../../db/prisma"
import { RequestError } from "../../utils/errors"

// Function to get all peer assessments
const getAll = async () => {
  const peerAssessments = await client.peerAssessment.findMany()

  if (!peerAssessments.length) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Peer assessments not found!")
  }
  return peerAssessments
}

// Function to get peer assessment by it's ID
const getById = async (unique: Prisma.PeerAssessmentWhereUniqueInput) => {
  const peerAssessment = await client.peerAssessment.findUnique({
    where: unique,
  })

  if (!peerAssessment) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "Peer assessment with this ID not found!"
    )
  }
  return peerAssessment
}

// Function to get by peer assessment by assesser's ID
const getByAssesserId = async (input: Prisma.PeerAssessmentWhereInput) => {
  const peerAssessments = await client.peerAssessment.findMany({
    where: input,
  })

  if (!peerAssessments.length) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "Peer assessments not found with this assessor ID!"
    )
  }
  return peerAssessments
}

// Function to get peer assessments by Assessee's ID
const getByAssessedId = async (input: Prisma.PeerAssessmentWhereInput) => {
  const peerAssessments = await client.peerAssessment.findMany({
    where: input,
  })

  if (!peerAssessments.length) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "Peer assessments not found with this assessee's ID!"
    )
  }
  return peerAssessments
}

// Function to get peer assessments by course's ID
const getByCourseId = async (input: Prisma.PeerAssessmentWhereInput) => {
  const peerAssessments = await client.peerAssessment.findMany({
    where: input,
  })

  if (!peerAssessments.length) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "Peer assessments for this course not found!"
    )
  }
  return peerAssessments
}

// Function to create a new peer assessment
// TODO: need to add check that the assessed is in the same project phase
// TODO: need to add check that the student is on the project that is in URL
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

export const peerAssessmentService = {
  create,
  getAll,
  getById,
  getByAssesserId,
  getByAssessedId,
  getByCourseId,
}
