import { Prisma } from "@prisma/client"
import { StatusCodes } from "http-status-codes"
import { client } from "../../db/prisma"
import { RequestError } from "../../utils/errors"

// Function for getting all playbooks
const getAll = async () => {
  const playbooks = await client.playBookEntry.findMany()

  if (!playbooks.length) {
    throw new RequestError(StatusCodes.NOT_FOUND, "No playbook entries found!")
  }
  return playbooks
}

// Function to fetch playbook by its ID
const getById = async (unique: Prisma.PlayBookEntryWhereUniqueInput) => {
  const playbook = await client.playBookEntry.findUnique({
    where: unique,
  })

  if (!playbook) {
    throw new RequestError(
      StatusCodes.NOT_FOUND,
      "No playbook entry with this ID"
    )
  }
  return playbook
}

// Function to fetch playbook entry with student's ID
const getByStudentId = async (input: Prisma.PlayBookEntryWhereInput) => {
  const playbook = await client.playBookEntry.findMany({
    where: input,
  })

  if (!playbook.length) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Playbook entry not found")
  }
  return playbook
}

// Function to fetch playbook entry with course's ID
const getByCourseId = async (input: Prisma.PlayBookEntryWhereInput) => {
  const playbook = await client.playBookEntry.findMany({
    where: input,
  })

  if (!playbook.length) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Playbook entry not found")
  }
  return playbook
}

// Function to create a new playbook entry
const create = async (input: Prisma.PlayBookEntryUncheckedCreateInput) => {
  const existingPlaybook = await client.playBookEntry.findMany({
    where: {
      studentId: input.studentId,
      semester: input.semester,
    },
  })

  if (existingPlaybook.length > 0) {
    throw new RequestError(
      StatusCodes.CONFLICT,
      "Playbook has already been returned!"
    )
  }

  if (!input.accepted) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "Playbook hasn't been fully filled!"
    )
  }

  if (input.isIntern) {
    if (![0, 7, 14].includes(input.internshipLength as number)) {
      throw new RequestError(
        StatusCodes.BAD_REQUEST,
        "Internship length must be selected"
      )
    }
  }

  if (input.internshipLength && !input.isIntern) {
    throw new RequestError(StatusCodes.BAD_REQUEST, "Not an intern!")
  }

  return await client.playBookEntry.create({
    data: input,
  })
}

// Function to update playbook entry object so admin can change internship's length
const update = async (
  input: Prisma.PlayBookEntryUpdateInput,
  unique: Prisma.PlayBookEntryWhereUniqueInput
) => {
  const playbook = await client.playBookEntry.findUnique({
    where: unique,
  })

  if (!playbook) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Playbook entry not found!")
  }

  return await client.playBookEntry.update({
    where: unique,
    data: input,
  })
}

// Used to delete playbooks by their ID
const deleteById = async (unique: Prisma.PlayBookEntryWhereUniqueInput) => {
  const playbook = await client.playBookEntry.findUnique({
    where: unique,
  })

  if (!playbook) {
    throw new RequestError(StatusCodes.NOT_FOUND, "Playbook entry not found")
  }
  await client.playBookEntry.delete({
    where: unique,
  })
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
