import { z } from "zod"
import { Prisma } from "@prisma/client"
import client from "../../db/prisma"

import { createCompetenceTrack } from "./competenceTrack.validator"

const getAll = async () => {
  return await client.competenceTrack.findMany()
}

const create = async (input: z.infer<typeof createCompetenceTrack>["body"]) => {
  return await client.competenceTrack.create({
    data: {
      ...input,
    },
  })
}

export const competenceTrackSevice = {
  getAll,
  create,
}
