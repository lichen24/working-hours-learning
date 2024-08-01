import { z } from "zod"

const getSkillByIdValidator = z.object({
  params: z.object({
    skillId: z.string(),
  }),
})

const createSkillValidator = z.object({
  body: z.object({
    name: z.string(),
  }),
})

export const skillValidator = {
  createSkillValidator,
  getSkillByIdValidator,
}
