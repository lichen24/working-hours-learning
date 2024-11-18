import { Prisma } from "@prisma/client"
import { StatusCodes } from "http-status-codes"
import { client } from "../../db/prisma"
import { RequestError } from "../../utils/errors"

/**
 * ! NEEDS REFACTORING
 * TODO: REFACTOR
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
  return await client.projectWork.create({ data })
}

/**
 * Function to update existing project work entry
 *
 * @param input - Update data: Start and end time, description, role and is the work remote
 * @param where - ID of the project work entry
 * @returns - Updated project work object
 */
const update = async (
  input: Prisma.ProjectWorkUpdateInput,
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
    data: input,
  })
}

/**
 * Function for admin to approve project work entry
 * Checks if the entry is denied that there has to be a comment
 *
 * @param input - Admin's comment and accepted
 * @param unique  - Project work's ID from URL
 * @returns - Updated project work object
 */
const updateProjectWorkAdmin = async (
  input: Prisma.ProjectWorkUpdateInput,
  unique: Prisma.ProjectWorkWhereUniqueInput
) => {
  const existingWorkEntry = await client.projectWork.findUnique({
    where: unique,
  })

  if (!existingWorkEntry) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "Project work entry not found with that ID!"
    )
  }

  if (!input.accepted && !input.adminsComment) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "Denied work entries need a comment!"
    )
  }

  return await client.projectWork.update({
    where: unique,
    data: input,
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
 * Function to get a single project work entry by it's ID
 *
 * @param unique - ID of the project work entry
 * @returns - Project work entry object
 */
const getProjectWorkById = async (
  unique: Prisma.ProjectWorkWhereUniqueInput
) => {
  const projectWorkEntry = await client.projectWork.findUnique({
    where: unique,
  })

  if (!projectWorkEntry) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "Project work entry with that ID not found!"
    )
  }

  return projectWorkEntry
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

  if (!projectWorkEntries.length && !input.workType) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "No project work entries not found!"
    )
  }

  return projectWorkEntries
}

/**
 * Function to get all project work entries by course's ID and user's ID
 *
 * @param input - Includes user's ID and course's ID
 * @returns - An array of project work entry objects
 */
const getProjectWorkByCourseId = async (
  input: Prisma.ProjectWorkWhereInput
) => {
  const projectWorkEntries = await client.projectWork.findMany({
    where: input,
  })

  if (!projectWorkEntries.length && !input.workType) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "No project work entries found!"
    )
  }

  return projectWorkEntries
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

  if (!projectWorkEntries.length && !input.workType) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "No project work entries found!"
    )
  }

  return projectWorkEntries
}

export const projectWorkService = {
  create,
  update,
  updateProjectWorkAdmin,
  deleteProjectWorkEntry,
  getProjectWorkById,
  getProjectWorkByWeekId,
  getProjectWorkByCourseId,
  getProjectWorkByProjectId,
}
