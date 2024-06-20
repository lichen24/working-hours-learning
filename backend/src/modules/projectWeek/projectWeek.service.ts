import client from "../../db/prisma"
import { z } from "zod"
import { Prisma } from "@prisma/client"
import { RequestError } from "../../utils/errors"
import { StatusCodes } from "http-status-codes"
import { projectWeekValidator } from "./projectWeek.validator"

/**
 * TODO: get: Is this needed? It isn't used anywhere. Route needs completion? DO LATER
 * TODO: refactor + refactoring the route + is it needed?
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
 */
const get = async (unique: Prisma.ProjectWeekWhereUniqueInput) => {
  return await client.projectWeek.findUnique({
    where: unique,
  })
}

/**
 * Function to update a project week
 *
 * @param data - All necessary data for the Project week entry
 * @param where - Week's ID
 * @returns - updated project Week entry object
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
 * ? Should sent automatically be set to true when routed to this instead of body?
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

/**
 * Gets all project weeks for a certain course for currently logged in
 * does not have calculated hours in the data
 * ? Where is this needed?
 * ? What to do without the calculated hours?
 * ! Completed the route so it works but it needs refactoring
 */
const getAllWorkInCourse = async (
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
 * @returns project object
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

/**
 * This function is used to get the current week's number
 * ? Library to do this?
 *
 * @returns - current week's numerical value
 */
const getCurrentWeekNumber = (): number => {
  //Gets current date
  const currentDate = new Date()
  //Gets 1st of january from current year
  const januaryFirst = new Date(currentDate.getFullYear(), 0, 1)

  let daysUntilNextMonday: number
  //Calculate how many days till the next monday
  //If january 1st is monday, set the next monday to be now
  //Otherwise calculate how many days left till next monday
  if (januaryFirst.getDay() === 1) {
    daysUntilNextMonday = 0
  } else {
    daysUntilNextMonday = 7 - (januaryFirst.getDay() % 7)
  }
  //Calculates the date of next monday
  const nextMonday = new Date(
    currentDate.getFullYear(),
    0,
    januaryFirst.getDate() + daysUntilNextMonday
  )

  let weekNumber: number

  //If current date is before than the next monday set week number to 52
  //For example, if january 1st is on friday and not at the beginning of the week
  if (currentDate < nextMonday) {
    weekNumber = 52
  }
  //If current date is after next monday calculate the week number
  if (currentDate > nextMonday) {
    weekNumber = Math.ceil(
      (currentDate.getTime() - nextMonday.getTime()) / (24 * 3600 * 1000) / 7
    )
  } else {
    //If the current date is the next monday (Jan 1st is on monday) it is the first week
    weekNumber = 1
  }

  return weekNumber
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
  getAllWorkInCourse,
  deleteByWeekId,
  getCurrentWeekNumber,
}
