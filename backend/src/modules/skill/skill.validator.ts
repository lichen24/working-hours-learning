import { z } from "zod"

const createSkillValidator = z.object({
  body: z.object({
    name: z.string(),
  }),
})

const getSkillByIdValidator = z.object({
  params: z.object({
    id: z.string(),
  }),
})

export const skillValidator = {
  createSkillValidator,
  getSkillByIdValidator,
}
