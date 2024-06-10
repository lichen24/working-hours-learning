import client from "../../db/prisma"
import { projectWeekValidator } from "./projectWeek.validator"
import { z } from "zod"
import { Prisma } from "@prisma/client"
import { RequestError } from "../../utils/errors"
import { StatusCodes } from "http-status-codes"

//creates week
const create = async (
  input: z.infer<typeof projectWeekValidator.createProjectWeek>["body"],
  id: string
) => {
  const week = getCurrentWeekNumber()
  const createWeek = await client.projectWeek.create({
    data: {
      ...input,
      week,
      userId: id,
    },
  })
  if (!createWeek) {
    throw new RequestError(StatusCodes.CONFLICT, "Allready exists")
  }
  return createWeek
}
//gets existing week by weekId
const get = async (unique: Prisma.ProjectWeekWhereUniqueInput) => {
  return await client.projectWeek.findUnique({
    where: unique,
  })
}
//Update existing week only admin
const update = async (
  data: z.infer<typeof projectWeekValidator.updateProjectWeek>["body"]
) => {
  const weekUpdate = await client.projectWeek.update({
    where: { weekId: data.weekId },
    data,
  })
  if (!weekUpdate) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Week not found")
  }
  return weekUpdate
}

//sent existing week and all projects under it
const sent = async (
  data: z.infer<typeof projectWeekValidator.sentProjectWeek>["body"]
) => {
  const weekSent = await client.projectWeek.update({
    where: { weekId: data.weekId },
    data,
  })
  if (!weekSent) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Week not found")
  }
  return weekSent
}

const getUser = async (id: string) => {
  const weekUser = await client.projectWeek.findMany({
    where: { userId: id },
  })
  if (!weekUser) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Weeks not found")
  }
  return weekUser
}

const getCurrentWeek = async (userId: string) => {
  const week = getCurrentWeekNumber()
  const weekUser = await client.projectWeek.findMany({
    where: { userId: userId, week },
  })
  if (!weekUser) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Weeks not found")
  }
  return weekUser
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

const getCourse = async (unique: Prisma.CourseWhereUniqueInput) => {
  const course = await client.course.findUnique({
    where: unique,
  })
  if (!course) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Foreignkey error")
  } else {
    return course
  }
}

const deleteWeek = async (unique: Prisma.ProjectWeekWhereUniqueInput) => {
  const getWeek = await client.projectWeek.findUnique({
    where: unique,
  })
  if (!getWeek) {
    throw new RequestError(StatusCodes.NOT_FOUND, "wrong id")
  }
  return getWeek
}

const getProject = async (unique: Prisma.ProjectWhereUniqueInput) => {
  const project = await client.project.findUnique({
    where: unique,
  })
  if (!project) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Foreignkey error")
  } else {
    return project
  }
}

const projectWeekService = {
  create,
  get,
  update,
  sent,
  getUser,
  getCurrentWeek,
  getCourse,
  getCourseAllWork,
  deleteWeek,
  getProject,
}

//Function to get current week seems to work, note considers january 1 to be in first week always and startign from there its not perfect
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

export default projectWeekService
