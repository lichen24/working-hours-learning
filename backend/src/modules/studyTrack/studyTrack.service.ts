import { z } from "zod"
import client from "../../db/prisma"
import { studyTrackValidator } from "./studyTrack.validator"

const create = async (
  input: z.infer<typeof studyTrackValidator.createStudyTrack>["body"]
) => {
  return await client.studyTrack.create({
    data: input,
  })
}

const getAll = async () => {
  return await client.studyTrack.findMany()
}

export const studyTrackService = {
  create,
  getAll,
}
