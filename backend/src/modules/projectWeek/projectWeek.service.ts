import client from "../../db/prisma"
import { projectWeekValidator } from "./projectWeek.validator"
import { z } from "zod"
import { Prisma } from "@prisma/client"
import { RequestError } from "../../utils/errors"
import { StatusCodes } from "http-status-codes"

/**
 * TODO: get: Is this needed? It isn't used anywhere. Route needs completion? DO LATER
 * TODO: getCurrentWeek: refactor
 * TODO: getCourseAllWork: Refactor + it is not used anywhere????? + naming
 * TODO: getCurrentWeekNumber: Possibly refactor
 */

/**
 * Function to create a new week entry
 *
 * @param data - All data for a week entry
 * @returns created week entry object
 */
const create = async (data: Prisma.ProjectWeekUncheckedCreateInput) => {
  await getProject({ id: data.projectId })
  await getCourse({ id: data.courseId })

  return await client.projectWeek.create({
    data,
  })
}

/**
 * Function to get a unique project week
 * ? This isn't used anywhere, is this necessary?
 * ? Route needs to be completed?
 *
 * @returns
 */
const get = async (unique: Prisma.ProjectWeekWhereUniqueInput) => {
  return await client.projectWeek.findUnique({
    where: unique,
  })
}

/**
 *
 * @param data - All necessary data for the Project week entry
 * @param where - Week's ID
 * @returns - updated project Week entry object
 *
 */
const update = async (
  data: Prisma.ProjectWeekUpdateInput,
  where: Prisma.ProjectWeekWhereUniqueInput
) => {
  const existingWeekEntry = await client.projectWeek.findUnique({
    where,
  })

  if (!existingWeekEntry) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Week entry not found!")
  }

  return await client.projectWeek.update({
    where,
    data,
  })
}

/**
 * Function to send project week
 *
 * @param data - boolean field sent, body should include true
 * @param where - Week ID which comes from URL params
 * @returns - updated project week object
 */
const sendWeek = async (
  data: Prisma.ProjectWeekUpdateInput,
  where: Prisma.ProjectWeekWhereUniqueInput
) => {
  const existingWeekEntry = await client.projectWeek.findUnique({
    where,
  })

  if (!existingWeekEntry) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Week entry not found!")
  }

  if (!data.sent) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "Sent must be changed to true!"
    )
  }

  return await client.projectWeek.update({
    where,
    data,
  })
}

/**
 * Function to get project weeks by user's ID
 *
 * @param unique - user's ID
 * @returns - an array of project week objects
 */
const getWeeksByUserId = async (
  unique: Prisma.ProjectWeekWhereUniqueInput["userId"]
) => {
  const projectWeek = await client.projectWeek.findMany({
    where: { userId: unique },
  })
  if (projectWeek.length === 0) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "Weeks not found for this user!"
    )
  }
  return projectWeek
}

/**
 * Function to get current project week by currently logged in user
 * 
 * @param userId - User's ID
 * @returns Array of project week objects from current week
 */
const getCurrentWeek = async (userId: string) => {
  const week = getCurrentWeekNumber()

  const currentWeek = await client.projectWeek.findMany({
    where: { userId: userId, week },
  })

  if (currentWeek.length === 0) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Week not found")
  }

  return currentWeek
}

//Gets all work done but not hours calculated
const getCourseAllWork = async (
  userId: string,
  data: z.infer<typeof projectWeekValidator.getFullCourse>["body"]
) => {
  const course = await client.projectWeek.findMany({
    where: {
      userId: userId,
      courseId: data.courseId,
    },
  })
  if (!course) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "No work done under user or wrong course"
    )
  } else {
    return course
  }
}

/**
 * Function to delete project week by it's ID
 *
 * @param unique - Week's ID
 */
const deleteByWeekId = async (
  unique: Prisma.ProjectWeekWhereUniqueInput["weekId"]
) => {
  const projectWeek = await client.projectWeek.findMany({
    where: { weekId: unique },
  })

  if (!projectWeek.length) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Project week not found!")
  }

  await client.projectWeek.delete({
    where: { weekId: unique },
  })
}

/**
 * Function to get course's information, checks if the course exists
 *
 * @param unique - Course's ID
 * @returns course object
 */
const getCourse = async (unique: Prisma.CourseWhereUniqueInput) => {
  const course = await client.course.findUnique({
    where: unique,
  })

  if (!course) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "Course with that ID not found!"
    )
  }

  return course
}

/**
 * Function to get Project's information and checking if it exists
 *
 * @param unique - project's ID
 * @returns
 */
const getProject = async (unique: Prisma.ProjectWhereUniqueInput) => {
  const project = await client.project.findUnique({
    where: unique,
  })

  if (!project) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "Project with that ID not found!"
    )
  }

  return project
}

//Function to get current week seems to work, note considers january 1 to be in first week always and starting from there its not perfect
function getCurrentWeekNumber(): number {
  const now = new Date()
  const start = new Date(now.getFullYear(), 0, 1)
  const diff = now.getTime() - start.getTime()
  const oneDay = 1000 * 60 * 60 * 24
  const dayOfYear = Math.floor(diff / oneDay)
  return Math.ceil((dayOfYear + start.getDay() + 1) / 7)
}

//gives into api console whats the current week is
console.log(`Current week number is: ${getCurrentWeekNumber()}`)

export const projectWeekService = {
  create,
  get,
  update,
  sendWeek,
  getWeeksByUserId,
  getCurrentWeek,
  getCourseAllWork,
  deleteByWeekId,
  getCurrentWeekNumber,
}
