import { Prisma } from "@prisma/client"
import client from "../../db/prisma"

const create = async (input: Prisma.PeerAssessmentUncheckedCreateInput) => {
  return await client.peerAssessment.create({
    data: input,
  })
}

const getAll = async () => {
  return await client.peerAssessment.findMany()
}

const get = async (unique: Prisma.PeerAssessmentWhereUniqueInput) => {
  return await client.peerAssessment.findUnique({
    where: unique,
  })
}


const getByAssesserId = async (assesserId: string) => {
  return await client.peerAssessment.findMany({
    where: { assesserId },
  })
}

const getByAssessedId = async (assessedId: string) => {
  return await client.peerAssessment.findMany({
    where: { assessedId },
  })
}

const getByCourseId = async (courseId: string) => {
  return await client.peerAssessment.findMany({
    where: { courseId },
  })
}

export const peerAssessmentService = {
  create,
  getAll,
  get,
  getByAssesserId,
  getByAssessedId,
  getByCourseId,
}
