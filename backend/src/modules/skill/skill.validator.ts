import { $Enums } from "@prisma/client"
import { z } from "zod"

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

const addSkillOnRoleValidator = z.object({
  params: z.object({
    skillId: z.string(),
  }),
  body: z.object({
    roleId: z.string(),
  }),
})

const addSkillOnProjectValidator = z.object({
  params: z.object({
    skillId: z.string(),
  }),
  body: z.object({
    projectId: z.string(),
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

const removeSkillOnRoleValidator = z.object({
  params: z.object({
    skillId: z.string(),
  }),
  body: z.object({
    roleId: z.string(),
  }),
})

const removeSkillOnProjectValidator = z.object({
  params: z.object({
    skillId: z.string(),
  }),
  body: z.object({
    projectId: z.string(),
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
  addSkillOnRoleValidator,
  addSkillOnProjectValidator,
  addSkillOnUserValidator,
  removeSkillOnRoleValidator,
  removeSkillOnProjectValidator,
  removeSkillOnUserValidator,
}
