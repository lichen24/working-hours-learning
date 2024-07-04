import { StatusCodes } from "http-status-codes"
import { Prisma } from "@prisma/client"
import client from "../../db/prisma"
import { RequestError } from "../../utils/errors"
import { playbookUtils } from "./playbook.utils"

/**
 * Function to create a new playbook entry
 *
 * @param data - id, semester, isIntern, accepted, courseId, studentId and createdAt
 * @returns created playbook entry object
 */
const create = async (data: Prisma.PlayBookEntryUncheckedCreateInput) => {
  const existingPlaybook = await client.playBookEntry.findMany({
    where: {
      studentId: data.studentId,
      semester: data.semester,
    },
  })

  if (existingPlaybook.length > 0) {
    throw new RequestError(
      StatusCodes.CONFLICT,
      "This student has already returned playbook in this semester!"
    )
  }

  if (!data.accepted) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "Playbook hasn't been filled!(Accepted)"
    )
  }

  if (data.isIntern) {
    if (![0, 7, 14].includes(data.internshipLength as number)) {
      throw new RequestError(
        StatusCodes.BAD_REQUEST,
        "Internship's length must be 0, 7 or 14 weeks."
      )
    }
  }

  if (data.internshipLength && !data.isIntern) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "Student is not an intern so no internship length allowed!"
    )
  }

  return await client.playBookEntry.create({
    data,
  })
}

/**
 * Function to update playbook entry object so admin can change internship's length
 *
 * @param data - Internship's length from body
 * @param whereInput  - Student's ID
 * @returns - Updated playbook entry object
 */
const update = async (
  data: Prisma.PlayBookEntryUpdateInput,
  whereInput: Prisma.PlayBookEntryWhereInput
) => {
  const currentSemester = playbookUtils.getSemesterFromMonth()
  const playbooks = await client.playBookEntry.findMany({
    where: { studentId: whereInput.studentId, semester: currentSemester },
  })

  const latestPlaybook = playbooks[0]

  if (!data) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "Internship's length is required!"
    )
  }

  if (!playbooks.length) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "No playbook entry found for this student!"
    )
  }

  if (!latestPlaybook.isIntern) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Student isn't an intern!")
  }

  return await client.playBookEntry.update({
    where: { id: latestPlaybook.id },
    data,
  })
}

/**
 * Used to delete playbooks by their ID
 *
 * @param id - Playbook's ID
 */
const deleteById = async (id: string) => {
  const playbook = await client.playBookEntry.findUnique({
    where: { id },
  })

  if (!playbook) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Playbook entry not found")
  }

  await client.playBookEntry.delete({
    where: { id },
  })
}

/**
 * Function for getting all playbooks
 *
 * @returns all playbook entries
 */
const getAll = async () => {
  const playbooks = await client.playBookEntry.findMany()
  if (!playbooks.length) {
    throw new RequestError(StatusCodes.NOT_FOUND, "No playbook entries found!")
  }
  return playbooks
}

/**
 * Function to fetch playbook by its ID
 *
 * @param id - playbook's ID
 * @returns a playbook
 */
const getById = async (unique: Prisma.PlayBookEntryWhereUniqueInput["id"]) => {
  const playbook = await client.playBookEntry.findUnique({
    where: {
      id: unique,
    },
  })
  if (!playbook) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "No playbook entry with this ID"
    )
  }
  return playbook
}

/**
 * Function to fetch playbook entry with student's ID
 *
 * @returns playbook entries for the specific student
 */
const getByStudentId = async (
  unique: Prisma.PlayBookEntryWhereUniqueInput["studentId"]
) => {
  const playbook = await client.playBookEntry.findMany({
    where: { studentId: unique },
  })
  if (!playbook.length) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Playbook entry not found")
  }
  return playbook
}

/**
 * Function to fetch playbook entry with course's ID
 *
 * @returns playbook entries for the specific course
 */
const getByCourseId = async (
  unique: Prisma.PlayBookEntryWhereUniqueInput["courseId"]
) => {
  const playbook = await client.playBookEntry.findMany({
    where: { courseId: unique },
  })
  if (!playbook.length) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Playbook entry not found")
  }
  return playbook
}

export const playbookService = {
  create,
  update,
  deleteById,
  getAll,
  getById,
  getByStudentId,
  getByCourseId,
}
