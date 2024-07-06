import { Prisma } from "@prisma/client"
import client from "../../db/prisma"

const create = async (input: Prisma.SelfAssessmentUncheckedCreateInput) => {
  return await client.selfAssessment.create({
    data: input,
  })
}

const getAll = async () => {
  return await client.selfAssessment.findMany()
}

const getbyId = async (unique: Prisma.SelfAssessmentWhereUniqueInput) => {
  return await client.selfAssessment.findUnique({
    where: unique,
  })
}


const getByUserId = async (userId: string) => {
  return await client.selfAssessment.findMany({
    where: { userId },
  })
}

const getByCourseId = async (courseId: string) => {
  return await client.selfAssessment.findMany({
    where: { courseId },
  })
}

const getByProjectId = async (projectId: string) => {
  return await client.selfAssessment.findMany({
    where: { projectId },
  })
}

export const selfAssessmentService = {
  create,
  getbyId,
  getAll,
  getByUserId,
  getByCourseId,
  getByProjectId,
}
