import { Prisma } from "@prisma/client"
import { StatusCodes } from "http-status-codes"
import client from "../../../db/prisma"
import { RequestError } from "../../../utils/errors"

const getProjectLogo = async (unique: Prisma.ProjectWhereUniqueInput) => {
  const project = await client.project.findUnique({
    where: unique,
    select: { id: true, logoId: true },
  })

  if (!project) {
    throw new RequestError(StatusCodes.NOT_FOUND, "project not found")
  }

  return project
}

export const logoService = {
  getProjectLogo,
}
