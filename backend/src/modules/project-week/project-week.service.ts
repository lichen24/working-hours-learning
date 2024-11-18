import { Prisma } from '@prisma/client'
import { StatusCodes } from 'http-status-codes'
import { client } from '../../db/prisma'
import { RequestError } from '../../utils/errors'
import { getCurrentWeekNumber } from './project-week.utils'

/**
 * ! NEEDS REFACTORING
 * TODO: REFACTOR
 */

/**
 * Function to create a new week entry
 *
 * @param data - All data for a week entry
 * @returns created week entry object
 */
const create = async (data: Prisma.ProjectWeekUncheckedCreateInput) => {
  const course = await client.course.findUnique({
    where: { id: data.courseId },
  })

  const project = await client.project.findUnique({
    where: { id: data.projectId },
  })

  if (!course) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      'Course with that ID not found!'
    )
  }

  if (!project) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      'Project with that ID not found!'
    )
  }

  return await client.projectWeek.create({
    data,
  })
}

/**
 * Function to update a project week
 *
 * @param input - All necessary data for the Project week entry
 * @param where - Week's ID
 * @returns - updated project Week entry object
 */
const update = async (
  input: Prisma.ProjectWeekUpdateInput,
  where: Prisma.ProjectWeekWhereUniqueInput
) => {
  const existingWeekEntry = await client.projectWeek.findUnique({
    where,
  })

  if (!existingWeekEntry) {
    throw new RequestError(StatusCodes.NOT_FOUND, 'Week entry not found!')
  }

  return await client.projectWeek.update({
    where,
    data: input,
  })
}

/**
 * Function to send project week
 *
 * ? Should sent automatically be set to true when routed to this instead of body?
 * @param input - boolean field sent, body should include true
 * @param where - Week ID which comes from URL params
 * @returns - updated project week object
 */
const sendWeek = async (
  input: Prisma.ProjectWeekUpdateInput,
  where: Prisma.ProjectWeekWhereUniqueInput
) => {
  const existingWeekEntry = await client.projectWeek.findUnique({
    where,
  })

  if (!existingWeekEntry) {
    throw new RequestError(StatusCodes.NOT_FOUND, 'Week entry not found!')
  }

  if (!input.sent) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      'Sent must be changed to true!'
    )
  }

  return await client.projectWeek.update({
    where,
    data: input,
  })
}

/**
 * Function to delete project week by it's ID
 *
 * @param unique - Week's ID
 */
const deleteByWeekId = async (
  unique: Prisma.ProjectWeekWhereUniqueInput['weekId']
) => {
  const projectWeek = await client.projectWeek.findMany({
    where: { weekId: unique },
  })

  if (!projectWeek.length) {
    throw new RequestError(StatusCodes.NOT_FOUND, 'Project week not found!')
  }

  await client.projectWeek.delete({
    where: { weekId: unique },
  })
}

/**
 * Function to get current project week by currently logged in user
 *
 * @param userId - User's ID
 * @returns Array of project week objects from current week
 */
const getCurrentWeek = async (
  unique: Prisma.ProjectWeekWhereUniqueInput['userId']
) => {
  const week = getCurrentWeekNumber()

  const currentWeek = await client.projectWeek.findMany({
    where: { userId: unique, week },
  })

  if (!currentWeek.length) {
    throw new RequestError(StatusCodes.NOT_FOUND, 'Week not found')
  }
  return currentWeek
}

/**
 * Function to get project weeks by user's ID
 *
 * @param unique - user's ID
 * @returns - an array of project week objects
 */
const getWeeksByUserId = async (input: Prisma.ProjectWeekWhereInput) => {
  const projectWeek = await client.projectWeek.findMany({
    where: input,
  })

  if (!projectWeek.length) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      'Weeks not found for this user!'
    )
  }
  return projectWeek
}

/**
 * Function to get all project weeks in a course
 *
 * @param unique - object which includes ID of the logged in user and the course's ID from params
 * @returns - an array of project week objects
 */
const getAllWeeksInCourse = async (input: Prisma.ProjectWeekWhereInput) => {
  const projectWeeks = await client.projectWeek.findMany({
    where: { courseId: input.courseId, userId: input.userId },
  })

  if (!projectWeeks.length) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      'No work weeks found under this course!'
    )
  }
  return projectWeeks
}

export const projectWeekService = {
  create,
  update,
  sendWeek,
  deleteByWeekId,
  getCurrentWeek,
  getWeeksByUserId,
  getAllWeeksInCourse,
}
