import { z } from "zod"

const createSkillValidator = z.object({
  body: z.object({
    name: z.string(),
  }),
})

export const skillValidator = {
  createSkillValidator,
}
