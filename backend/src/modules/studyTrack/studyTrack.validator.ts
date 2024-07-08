import { z } from "zod"

const createStudyTrackValidator = z.object({
  body: z.object({
    name: z.string(),
  }),
})

export const studyTrackValidator = {
  createStudyTrackValidator,
}
