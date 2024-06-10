import { z } from "zod"
import client from "../../db/prisma"
import { competenceTrackValidator } from "./competenceTrack.validator"

const getAll = async () => {
  return await client.competenceTrack.findMany()
}

const create = async (
  input: z.infer<typeof competenceTrackValidator.createCompetenceTrack>["body"]
) => {
  return await client.competenceTrack.create({
    data: input,
  })
}

export const competenceTrackService = {
  getAll,
  create,
}
