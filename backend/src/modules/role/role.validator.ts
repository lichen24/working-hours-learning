import { z } from "zod"
import { filterRoleSkillSchema } from "../../types/request-filter"

const getRoleValidator = z.object({
  params: z.object({
    roleId: z.string(),
  }),
})

const getPaginatedRolesValidator = z.object({
  query: z.object({
    ...filterRoleSkillSchema,
  }),
})

const createRoleTypeValidator = z.object({
  body: z.object({
    name: z.string(),
  }),
})

const createRoleValidator = z.object({
  body: z.object({
    name: z.string(),
    type: z.string(),
  }),
})

const updateRoleValidator = z.object({
  params: z.object({
    roleId: z.string(),
  }),
  body: z.object({
    name: z.string(),
    type: z.string(),
  }),
})

const addRoleOnUserValidator = z.object({
  params: z.object({
    userId: z.string(),
  }),
  body: z.object({
    role: z.string(),
    isInterested: z.boolean(),
  }),
})

const addManyRoleOnUserValidator = z.object({
  params: z.object({
    userId: z.string(),
  }),
  body: z.object({
    roles: z
      .object({
        role: z.string(),
        isInterested: z.boolean(),
      })
      .array(),
  }),
})

const removeRoleOnUserValidator = z.object({
  params: z.object({
    userId: z.string(),
  }),
  body: z.object({
    role: z.string(),
  }),
})

const removeManyRoleOnUserValidator = z.object({
  body: z.object({
    data: z
      .object({
        userId: z.string(),
        roleId: z.string(),
      })
      .array(),
  }),
})

const deleteRoleValidator = z.object({
  params: z.object({
    roleId: z.string(),
  }),
})

const deleteRoleTypeValidator = z.object({
  params: z.object({
    name: z.string(),
  }),
})

export const roleValidator = {
  getRoleValidator,
  getPaginatedRolesValidator,
  createRoleTypeValidator,
  createRoleValidator,
  updateRoleValidator,
  addRoleOnUserValidator,
  addManyRoleOnUserValidator,
  removeRoleOnUserValidator,
  removeManyRoleOnUserValidator,
  deleteRoleValidator,
  deleteRoleTypeValidator,
}
