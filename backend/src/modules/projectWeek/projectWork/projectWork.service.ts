import client from "../../../db/prisma"
import {
  ProjectWorkValidator,
  createProjectWork,
} from "./projectWork.validator"
import { date, z } from "zod"
import { Prisma } from "@prisma/client"
import { RequestError } from "../../../utils/errors"
import { StatusCodes } from "http-status-codes"

//Service for creating projectwork
const create = async (input: z.infer<typeof createProjectWork>["body"]) => {
  return await client.projectWork.create({
    data: {
      ...input,
    },
  })
}

const update = async (
  weekId: string,
  data: z.infer<typeof ProjectWorkValidator.updateProjectWork>["body"]
) => {
  const workUpdate = await client.projectWork.updateMany({
    where: { weekId: weekId },
    data,
  })
  if (!workUpdate) {
    throw new RequestError(StatusCodes.NOT_FOUND, "works not found")
  }
  return workUpdate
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

//Service for getting existing projectWork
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

const projectWorkService = {
  create,
  get,
  update,
  getall,
  verify,
}

export default projectWorkService
