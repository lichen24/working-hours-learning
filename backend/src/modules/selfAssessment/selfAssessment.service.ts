import { Prisma } from "@prisma/client"
import { StatusCodes } from "http-status-codes"
import { client } from "../../db/prisma"
import { RequestError } from "../../utils/errors"
import { projectService } from "../project/project.service"

/**
 * Function to create a self assessment
 * Checks if there is an existing self assessment for this user on this project and course
 *
 * @param input - Self assessment's data, check schema
 */
const create = async (input: Prisma.SelfAssessmentUncheckedCreateInput) => {
  await projectService.getProjectById({ id: input.projectId })

  const projectsOnUser = await projectService.getProjectByUserId({
    userId: input.userId,
  })

  const isUserProjectMember = projectsOnUser.find(
    (project) => project.id === input.projectId
  )

  if (!isUserProjectMember) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "You are not a member on this project!"
    )
  }

  const existingSelfAssessment = await client.selfAssessment.findMany({
    where: {
      userId: input.userId,
      projectId: input.projectId,
      courseId: input.courseId,
    },
  })

  if (existingSelfAssessment.length > 0) {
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

/**
 * Gets self assessment by it's ID
 * Takes ID from URL parameters
 *
 * @param unique - ID of the self assessment
 * @returns - An self assessment object
 */
const getById = async (unique: Prisma.SelfAssessmentWhereUniqueInput) => {
  const selfAssessment = await client.selfAssessment.findUnique({
    where: unique,
  })

  if (!selfAssessment) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "Self assessment with that ID not found!"
    )
  }
  return selfAssessment
}

/**
 * Function to get all self assessments by user's ID
 *
 * @param input - user's ID
 * @returns - An array of self assessment objects
 */
const getByUserId = async (input: Prisma.SelfAssessmentWhereInput) => {
  const selfAssessments = await client.selfAssessment.findMany({
    where: input,
  })

  if (!selfAssessments.length) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "Self assessments not found for this user!"
    )
  }
  return selfAssessments
}

/**
 * Function to get self assessments by course's ID
 *
 * @param input - Course's ID
 * @returns - An array of self assessment objects
 */
const getByCourseId = async (input: Prisma.SelfAssessmentWhereInput) => {
  const selfAssessments = await client.selfAssessment.findMany({
    where: input,
  })

  if (!selfAssessments.length) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "Self assessments not found for this course!"
    )
  }
  return selfAssessments
}

/**
 * Function to get all self assessment by project's ID
 *
 * @param input - Project's ID
 * @returns - An array of self assessment objects
 */
const getByProjectId = async (input: Prisma.SelfAssessmentWhereInput) => {
  const selfAssessments = await client.selfAssessment.findMany({
    where: input,
  })

  if (!selfAssessments.length) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "Self assessments not found for this project!"
    )
  }
  return selfAssessments
}

export const selfAssessmentService = {
  create,
  getById,
  getAll,
  getByUserId,
  getByCourseId,
  getByProjectId,
}
