import client from "../../db/prisma"
import { projectWorkValidator } from "./projectWork.validator"
import { z } from "zod"
import { Prisma } from "@prisma/client"
import { RequestError } from "../../utils/errors"
import { StatusCodes } from "http-status-codes"

/**
 * TODO: Refactor all functions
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
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "Project work entry with that ID not found!"
    )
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
 * Function to get all project work entries by course's ID and user's ID
 *
 * @param input - Includes user's ID and course's ID
 * @returns - An array of project work entry objects
 */
const getCourseAllHours = async (input: Prisma.ProjectWorkWhereInput) => {
  const projectWorkEntries = await client.projectWork.findMany({
    where: input,
  })

  if (!projectWorkEntries.length) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "No project work entries found for this student on this course"
    )
  }

  return projectWorkEntries
}

/**
 * Function to get project work by week's ID for currently logged in user
 *
 * @param input - Includes user's ID and week's ID
 * @returns - An array of project work entry objects
 */
const getProjectWorkByWeekId = async (input: Prisma.ProjectWorkWhereInput) => {
  const projectWorkEntries = await client.projectWork.findMany({
    where: input,
  })

  if (!projectWorkEntries.length) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Work entries not found!")
  }

  return projectWorkEntries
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

/**
 * Function to get project work by project's ID for currently logged in user
 * 
 * @param input - Includes user's ID and project's ID
 * @returns - An array of project work entry objects
 */
const getProjectWorkByProjectId = async (
  input: Prisma.ProjectWorkWhereInput
) => {
  const projectWorkEntries = await client.projectWork.findMany({
    where: input,
  })

  if (!projectWorkEntries.length) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "No project work entries found!"
    )
  }

  return projectWorkEntries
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
/*
const getRemoteHoursCourse = async (input: Prisma.ProjectWorkWhereInput) => {
  const projectWorkEntries = await client.projectWork.findMany({
    where: input
  })
  
  if (!projectWorkEntries.length) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Project work entries were not found!")
  }

  return projectWorkEntries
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
  data: z.infer<typeof projectWorkValidator.getProjectWorkByWeekId>["body"]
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
  data: z.infer<typeof projectWorkValidator.getProjectWorkByWeekId>["body"]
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
*/
const projectWorkService = {
  create,
  get,
  update,
  getall,
  updateProjectWorkAdmin,
  getProjectWorkByWeekId,
  getProject,
  getCourse,
  getWeek,
  getCourseAllHours,
  deleteProjectWorkEntry,
  getProjectWorkByProjectId,
  getRole,
  getInternship,
  //getRemoteHoursCourse,
  //getOnsiteHoursProject,
  //getOnsiteHoursWeek,
  //getRemoteHoursProject,
  //getRemoteHoursWeek,
  //getOnsiteHoursCourse,
}

export default projectWorkService
