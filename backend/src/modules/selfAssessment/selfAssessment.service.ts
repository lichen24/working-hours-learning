import { Prisma } from "@prisma/client"
import { StatusCodes } from "http-status-codes"
import client from "../../db/prisma"
import { RequestError } from "../../utils/errors"

/**
 * Function to create a self assessment
 * Checks if there is an existing self assessment for this user on this project and course
 *
 * @param input - Self assessment's data, check schema
 */
const create = async (input: Prisma.SelfAssessmentUncheckedCreateInput) => {
  const existingSelfAssessment = await client.selfAssessment.findMany({
    where: {
      userId: input.userId,
      projectId: input.projectId,
      courseId: input.courseId,
    },
  })

  if (existingSelfAssessment) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "You already have filled self assessment for this project!"
    )
  }

  await client.selfAssessment.create({
    data: input,
  })
}

/**
 * Function to get all self assessments
 *
 * @returns - An array of self assessment objects
 */
const getAll = async () => {
  const selfAssessments = await client.selfAssessment.findMany()

  if (!selfAssessments.length) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Self assessments not found!")
  }
  return selfAssessments
}

const getbyId = async (unique: Prisma.SelfAssessmentWhereUniqueInput) => {
  return await client.selfAssessment.findUnique({
    where: unique,
  })
}

const getByUserId = async (userId: string) => {
  return await client.selfAssessment.findMany({
    where: { userId },
  })
}

const getByCourseId = async (courseId: string) => {
  return await client.selfAssessment.findMany({
    where: { courseId },
  })
}

const getByProjectId = async (projectId: string) => {
  return await client.selfAssessment.findMany({
    where: { projectId },
  })
}

export const selfAssessmentService = {
  create,
  getbyId,
  getAll,
  getByUserId,
  getByCourseId,
  getByProjectId,
}
