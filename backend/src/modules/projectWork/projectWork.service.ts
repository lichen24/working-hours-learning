import client from "../../db/prisma"
import { ProjectWorkValidator } from "./projectWork.validator"
import { z } from "zod"
import { Prisma } from "@prisma/client"
import { RequestError } from "../../utils/errors"
import { StatusCodes } from "http-status-codes"

/**
 * TODO: Refactor everything
 * TODO: Commenting
 * TODO: Fix error handling
 * TODO: use ID as params in routes instead of body
 */

/**
 * Function to create project work entry
 *
 * @param data - All necessary data to create project work entry
 * @returns - Created project work entry object
 *
 * ! Need to add error handling
 * ? Is the relation to work week project needed?
 */
const create = async (data: Prisma.ProjectWorkUncheckedCreateInput) => {
  console.log(data)

  const projectWorkEntry = await client.projectWork.create({ data })

  return projectWorkEntry
}

/**
 * Function to update existing project work entry
 *
 * @param data - Update data: Start and end time, description, role and is the work remote
 * @param where - ID of the project work entry
 * @returns - Updated project work object
 */
const update = async (
  data: Prisma.ProjectWorkUpdateInput,
  where: Prisma.ProjectWorkWhereUniqueInput
) => {
  const existingWorkEntry = await client.projectWork.findUnique({
    where,
  })

  if (!existingWorkEntry) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Work entry not found!")
  }

  return await client.projectWork.update({
    where,
    data,
  })
}

/**
 * Function to delete project work entry
 * 
 * @param unique - Project work's ID from URL params
 * @returns 
 */
const deleteProjectWorkEntry = async (
  unique: Prisma.ProjectWorkWhereUniqueInput
) => {
  const existingWorkEntry = await client.projectWork.findUnique({
    where: unique,
  })

  if (!existingWorkEntry) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Work entry not found!")
  }

  return await client.projectWork.delete({
    where: unique,
  })
}

const verify = async (
  unique: Prisma.ProjectWorkWhereUniqueInput["id"],
  data: z.infer<typeof ProjectWorkValidator.verifyProjectWork>["body"]
) => {
  const workUpdate = await client.projectWork.update({
    where: { id: unique },
    data,
  })
  if (!workUpdate) {
    throw new RequestError(StatusCodes.NOT_FOUND, "work not found")
  }
  return workUpdate
}

//Service for getting existing project work
const get = async (unique: Prisma.ProjectWorkWhereUniqueInput) => {
  const work = await client.projectWork.findUnique({
    where: unique,
  })
  return work
}
const getall = async (weekId: string) => {
  return await client.projectWork.findMany({
    where: { weekId: weekId },
  })
}
//Gets users week
const getUsersWeek = async (
  userId: string,
  input: z.infer<typeof ProjectWorkValidator.projectWorkWeekGet>["body"]
) => {
  const week = await client.projectWork.findMany({
    where: { weekId: input.weekId, userId: userId },
  })
  if (!week) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Non-existent user or week")
  } else {
    return week
  }
}
//Gets users course
const getCourse = async (unique: Prisma.CourseWhereUniqueInput) => {
  const course = await client.course.findUnique({
    where: unique,
  })
  if (!course) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Foreign key error")
  }
  return course
}
//Gets users project
const getProject = async (unique: Prisma.ProjectWhereUniqueInput) => {
  const project = await client.project.findUnique({
    where: unique,
  })
  if (!project) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Foreign key error")
  }
  return project
}
//Gets users week used for checking if exists the projectWeek could most likely be merged with getUsersWeek
const getWeek = async (unique: Prisma.ProjectWeekWhereUniqueInput) => {
  const project = await client.projectWeek.findUnique({
    where: unique,
  })
  if (!project) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Foreign key error")
  }
  return project
}
//Get all hours done for course
const getCourseAllHours = async (
  userId: string,
  data: z.infer<typeof ProjectWorkValidator.getFullCourse>["body"]
) => {
  const courseHours = await client.projectWork.findMany({
    where: {
      userId: userId,
      courseId: data.courseId,
    },
  })
  if (!courseHours) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "No work done under user or wrong course"
    )
  } else {
    return courseHours
  }
}

const getProjectAllHours = async (
  userId: string,
  data: z.infer<typeof ProjectWorkValidator.getFullProject>["body"]
) => {
  const projectHours = await client.projectWork.findMany({
    where: {
      userId: userId,
      courseId: data.projectId,
    },
  })
  if (!projectHours) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "No work done under user or wrong project"
    )
  } else {
    return projectHours
  }
}

const getRole = async (unique: Prisma.RoleWhereUniqueInput) => {
  const Role = await client.role.findUnique({
    where: unique,
  })
  if (!Role) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Foreign key error")
  } else {
    return Role
  }
}

const getInternship = async (unique: Prisma.CourseWhereUniqueInput) => {
  const Internship = await client.course.findUnique({
    where: unique,
  })
  if (!Internship) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Foreign key error")
  } else {
    return Internship.isInternship
  }
}

const getRemoteHoursCourse = async (
  userId: string,
  data: z.infer<typeof ProjectWorkValidator.getFullCourse>["body"]
) => {
  const Hours = await client.projectWork.findMany({
    where: {
      userId: userId,
      courseId: data.courseId,
      remoteWork: true,
    },
  })
  return Hours
}

const getOnsiteHoursCourse = async (
  userId: string,
  data: z.infer<typeof ProjectWorkValidator.getFullCourse>["body"]
) => {
  const Hours = await client.projectWork.findMany({
    where: {
      userId: userId,
      courseId: data.courseId,
      remoteWork: false,
    },
  })
  return Hours
}

const getRemoteHoursProject = async (
  userId: string,
  data: z.infer<typeof ProjectWorkValidator.getFullProject>["body"]
) => {
  const Hours = await client.projectWork.findMany({
    where: {
      userId: userId,
      courseId: data.projectId,
      remoteWork: false,
    },
  })
  return Hours
}

const getOnsiteHoursProject = async (
  userId: string,
  data: z.infer<typeof ProjectWorkValidator.getFullProject>["body"]
) => {
  const Hours = await client.projectWork.findMany({
    where: {
      userId: userId,
      projectId: data.projectId,
      remoteWork: true,
    },
  })
  return Hours
}

const getRemoteHoursWeek = async (
  userId: string,
  data: z.infer<typeof ProjectWorkValidator.projectWorkWeekGet>["body"]
) => {
  const Hours = await client.projectWork.findMany({
    where: {
      userId: userId,
      weekId: data.weekId,
      remoteWork: true,
    },
  })
  return Hours
}
const getOnsiteHoursWeek = async (
  userId: string,
  data: z.infer<typeof ProjectWorkValidator.projectWorkWeekGet>["body"]
) => {
  const Hours = await client.projectWork.findMany({
    where: {
      userId: userId,
      weekId: data.weekId,
      remoteWork: false,
    },
  })
  return Hours
}
const projectWorkService = {
  create,
  get,
  update,
  getall,
  verify,
  getUsersWeek,
  getProject,
  getCourse,
  getWeek,
  getCourseAllHours,
  deleteProjectWorkEntry,
  getProjectAllHours,
  getRole,
  getInternship,
  getRemoteHoursCourse,
  getOnsiteHoursProject,
  getOnsiteHoursWeek,
  getRemoteHoursProject,
  getRemoteHoursWeek,
  getOnsiteHoursCourse,
}

export default projectWorkService
