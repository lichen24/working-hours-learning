import { z } from "zod"

export const createStudyTrack = z.object({
  body: z.object({
    name: z.string(),
  }),
})
