import { $Enums } from "@prisma/client"
import { z } from "zod"
import { filterRoleSkillSchema } from "../../types/request-filter"

const getSkillByIdValidator = z.object({
  params: z.object({
    skillId: z.string(),
  }),
})

const getPaginatedSkillsValidator = z.object({
  query: z.object({
    ...filterRoleSkillSchema,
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

const updateSkillValidator = z.object({
  params: z.object({
    skillId: z.string(),
  }),
  body: z.object({
    name: z.string(),
    type: z.nativeEnum($Enums.SkillType),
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
    skillId: z.string(),
    wantToLearn: z.boolean(),
  }),
})

const addManySkillOnUserValidator = z.object({
  params: z.object({
    userId: z.string(),
  }),
  body: z.object({
    skills: z
      .object({
        skillId: z.string(),
        wantToLearn: z.boolean(),
      })
      .array(),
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
    skillId: z.string(),
  }),
})

const removeManySkillOnUserValidator = z.object({
  body: z.object({
    data: z
      .object({
        userId: z.string(),
        skillId: z.string(),
      })
      .array(),
  }),
})

export const skillValidator = {
  createSkillValidator,
  getPaginatedSkillsValidator,
  updateSkillValidator,
  getSkillByIdValidator,
  addSkillOnRoleValidator,
  addSkillOnProjectValidator,
  addSkillOnUserValidator,
  addManySkillOnUserValidator,
  removeSkillOnRoleValidator,
  removeSkillOnProjectValidator,
  removeSkillOnUserValidator,
  removeManySkillOnUserValidator,
}
