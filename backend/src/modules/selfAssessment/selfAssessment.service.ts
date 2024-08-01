import { Prisma } from "@prisma/client"
import { StatusCodes } from "http-status-codes"
import { client } from "../../db/prisma"
import { RequestError } from "../../utils/errors"
import { projectService } from "../project/project.service"

// Function to get all self assessments
const getAll = async () => {
  const selfAssessments = await client.selfAssessment.findMany()

  if (!selfAssessments.length) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Self assessments not found!")
  }
  return selfAssessments
}

// Gets self assessment by it's ID
const getById = async (unique: Prisma.SelfAssessmentWhereUniqueInput) => {
  const selfAssessment = await client.selfAssessment.findUnique({
    where: unique,
  })

  if (!selfAssessment) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Self assessment not found!")
  }
  return selfAssessment
}

// Function to get all self assessments by user's ID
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

// Function to get self assessments by course's ID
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

// Function to get all self assessment by project's ID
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

// Function to create a self assessment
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
      "You have already filled self assessment for this project!"
    )
  }

  await client.selfAssessment.create({
    data: input,
  })
}

export const selfAssessmentService = {
  create,
  getById,
  getAll,
  getByUserId,
  getByCourseId,
  getByProjectId,
}
