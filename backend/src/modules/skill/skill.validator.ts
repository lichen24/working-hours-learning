import { $Enums } from '@prisma/client'
import { z } from 'zod'

const getSkillByIdValidator = z.object({
  params: z.object({
    skillId: z.string(),
  }),
})

const createSkillValidator = z.object({
  body: z.object({
    name: z.string(),
    type: z.nativeEnum($Enums.SkillType),
  }),
})

const addSkillOnUserValidator = z.object({
  params: z.object({
    userId: z.string(),
  }),
  body: z.object({
    skill: z.string(),
    wantToLearn: z.boolean(),
  }),
})

const removeSkillOnUserValidator = z.object({
  params: z.object({
    userId: z.string(),
  }),
  body: z.object({
    skill: z.string(),
  }),
})

export const skillValidator = {
  createSkillValidator,
  getSkillByIdValidator,
  addSkillOnUserValidator,
  removeSkillOnUserValidator,
}
