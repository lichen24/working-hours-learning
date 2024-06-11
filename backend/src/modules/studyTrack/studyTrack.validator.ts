import { z } from "zod"

const createStudyTrack = z.object({
  body: z.object({
    name: z.string(),
  }),
})

export const studyTrackValidator = {
  createStudyTrack,
}
