import { z } from "zod"
import client from "../../db/prisma"
import { studyTrackValidator } from "./studyTrack.validator"

const getAll = async () => {
  return await client.studyTrack.findMany()
}

const create = async (
  input: z.infer<typeof studyTrackValidator.createStudyTrack>["body"]
) => {
  return await client.studyTrack.create({
    data: input,
  })
}

export const studyTrackService = {
  getAll,
  create,
}
