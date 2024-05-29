import { z } from "zod"
import { Prisma } from "@prisma/client"
import client from "../../db/prisma"

import { createPeerAssessment } from "./peerAssessment.validator"

const create = async (input: z.infer<typeof createPeerAssessment>["body"]) => {
  return await client.peerAssessment.create({
    data: {
      ...input,
    },
  })
}

const get = async (unique: Prisma.PeerAssessmentWhereUniqueInput["id"]) => {
  return await client.peerAssessment.findUnique({
    where: { id: unique },
  })
}

const getAll = async () => {
  return await client.peerAssessment.findMany()
}

const getByAssesserId = async (
  unique: Prisma.PeerAssessmentWhereUniqueInput["assesserId"]
) => {
  return await client.peerAssessment.findMany({
    where: { assesserId: unique },
  })
}

const getByAssessedId = async (
  unique: Prisma.PeerAssessmentWhereUniqueInput["assessedId"]
) => {
  return await client.peerAssessment.findMany({
    where: { assessedId: unique },
  })
}

const getByCourseId = async (
  unique: Prisma.PeerAssessmentWhereUniqueInput["courseId"]
) => {
  return await client.peerAssessment.findMany({
    where: { courseId: unique },
  })
}

export const peerAssessmentService = {
  create,
  get,
  getAll,
  getByAssesserId,
  getByAssessedId,
  getByCourseId,
}
