import { z } from "zod"
import client from "../../db/prisma"

import { createStudyTrack } from "./studyTrack.validator"

const getAll = async () => {
  return await client.studyTrack.findMany()
}

const create = async (input: z.infer<typeof createStudyTrack>["body"]) => {
  return await client.studyTrack.create({
    data: {
      ...input,
    },
  })
}

export const studyTrackSevice = {
  getAll,
  create,
}
