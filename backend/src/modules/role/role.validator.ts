import { $Enums } from "@prisma/client"
import { z } from "zod"
import { filterRoleSkillSchema } from "../..//types/request-filter"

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

const createRoleValidator = z.object({
  body: z.object({
    name: z.string(),
    type: z.nativeEnum($Enums.RoleType),
  }),
})

const updateRoleValidator = z.object({
  params: z.object({
    roleId: z.string(),
  }),
  body: z.object({
    name: z.string(),
    type: z.nativeEnum($Enums.RoleType),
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

const removeRoleOnUserValidator = z.object({
  params: z.object({
    userId: z.string(),
  }),
  body: z.object({
    role: z.string(),
  }),
})

const deleteRoleValidator = z.object({
  params: z.object({
    roleId: z.string(),
  }),
})

export const roleValidator = {
  getRoleValidator,
  getPaginatedRolesValidator,
  createRoleValidator,
  updateRoleValidator,
  addRoleOnUserValidator,
  removeRoleOnUserValidator,
  deleteRoleValidator,
}
