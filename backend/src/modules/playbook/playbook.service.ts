import { StatusCodes } from "http-status-codes"
import client from "../../db/prisma"
import { RequestError } from "../../utils/errors"
import { createPlaybook, getSemesterFromMonth } from "./playbook.validator"
import { z } from "zod"

//Used for creating the playbook entry
const create = async (input: z.infer<typeof createPlaybook>["body"]) => {
  const existingPlaybook = await client.playBookEntry.findUnique({
    where: { id: input.id },
  })

  //Getting current month, +1 is needed because months start from 0 (january = 0 etc.)
  const currentMonth = new Date().getMonth() + 1

  //Adding the semester and using a function in validator which checks which semester it is
  const semester = getSemesterFromMonth(currentMonth)
  //Combining the data
  const dataWithSemester = {
    ...input,
    semester,
  }

  if (!dataWithSemester.accepted) {
    throw new RequestError(
      StatusCodes.BAD_REQUEST,
      "Playbook hasn't been filled!(Accepted)"
    )
  }

  if (existingPlaybook) {
    throw new RequestError(
      StatusCodes.CONFLICT,
      "Playbook entry with this ID already exists"
    )
  }

  //Creating the new entry according to the combined data
  const newEntry = await client.playBookEntry.create({
    data: dataWithSemester,
  })
  return newEntry
}

//Function to get all playbook entries
const getAll = async () => {
  const playbooks = await client.playBookEntry.findMany()
  if (playbooks.length === 0) {
    throw new RequestError(StatusCodes.NOT_FOUND, "No playbook entries found!")
  }
  return playbooks
}

//Function to get single playbook entries using ID (api/v1/playbook/:id)
const getById = async (id: string) => {
  const playbook = await client.playBookEntry.findUnique({
    where: {
      id,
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

const playbookService = {
  create,
  getAll,
  getById,
  deleteById,
}

export default playbookService
