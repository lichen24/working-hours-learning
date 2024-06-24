import client from "../../db/prisma"
import { projectWorkValidator } from "./projectWork.validator"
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
 * ? Is the relation to work week project needed
 * ? Does project week even need project?
 * ? is it meant to be a single week where all work goes under? then automation for it?
 */
const create = async (data: Prisma.ProjectWorkUncheckedCreateInput) => {
  console.log(data)

  return await client.projectWork.create({ data })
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
 * @returns - Deleted project work entry object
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

/**
 * Function for admin to approve project work entry
 * Checks if the entry is denied that there has to be a comment
 * 
 * @param data - Admin's comment and accepted
 * @param unique  - Project work's ID from URL
 * @returns - Updated project work object
 */
const updateProjectWorkAdmin = async (
  data: Prisma.ProjectWorkUpdateInput,
  unique: Prisma.ProjectWorkWhereUniqueInput
) => {
  const existingWorkEntry = client.projectWork.findUnique({
    where: unique,
  })

  if (!existingWorkEntry) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "Project work entry not found with that ID!"
    )
  }

  if (!data.accepted && !data.adminsComment) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "Denied work entries need a comment!"
    )
  }

  return await client.projectWork.update({
    where: unique,
    data,
  })
}

/**
 * ! Used to get a single project work entry by ID
 * TODO: Comments
 * TODO: Better naming
 * TODO: Error handling
 */
const get = async (unique: Prisma.ProjectWorkWhereUniqueInput) => {
  const work = await client.projectWork.findUnique({
    where: unique,
  })

  if (!work) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Project work entry with that ID not found!")
  }

  return work
}

/**
 * ! Is not used
 * ! I think the point is to get all project work entries by week's ID (could be changed to week number)
 * ! Includes all project work entries for all users in a specific week
 * TODO: Refactor
 * TODO: Finish route
 * TODO: Error handling
 */
const getall = async (weekId: string) => {
  return await client.projectWork.findMany({
    where: { weekId: weekId },
  })
}

/**
 * ! Point is to get all work hours in a course by user's ID and course's ID
 * TODO: Refactor
 * TODO: Comments
 * TODO: Better naming
 * TODO: Use Prisma types instead of zod
 * TODO: Fix error handling
 */
const getCourseAllHours = async (
  userId: string,
  data: z.infer<typeof projectWorkValidator.getFullCourse>["body"]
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

//Gets users week
const getUsersWeek = async (
  userId: string,
  input: z.infer<typeof projectWorkValidator.projectWorkWeekGet>["body"]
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

const getProjectAllHours = async (
  userId: string,
  data: z.infer<typeof projectWorkValidator.getFullProject>["body"]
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
  data: z.infer<typeof projectWorkValidator.getFullCourse>["body"]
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
  data: z.infer<typeof projectWorkValidator.getFullCourse>["body"]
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
  data: z.infer<typeof projectWorkValidator.getFullProject>["body"]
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
  data: z.infer<typeof projectWorkValidator.getFullProject>["body"]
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
  data: z.infer<typeof projectWorkValidator.projectWorkWeekGet>["body"]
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
  data: z.infer<typeof projectWorkValidator.projectWorkWeekGet>["body"]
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
  updateProjectWorkAdmin,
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
